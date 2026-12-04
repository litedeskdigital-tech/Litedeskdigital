#!/usr/bin/env node
// Headless smoke test of web/parline.html: renders every state and tab, runs sync + weekly optimisation,
// imports a CSV with quoted fields, and fails on page errors, "NaN" or "undefined" in the visible text.
// Usage: node scripts/smoke.cjs [--screenshot out.png]
const path = require('path');
const fs = require('fs');
const os = require('os');
const { chromium } = require('playwright');

const file = 'file://' + path.join(__dirname, '..', 'web', 'parline.html');
const shotArg = process.argv.indexOf('--screenshot');
const failures = [];

(async () => {
  // PW_CHANNEL=chrome uses the runner's preinstalled Google Chrome (CI), skipping a browser download.
  const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  const page = await browser.newPage({ viewport: { width: 400, height: 860 } });
  page.on('pageerror', (e) => failures.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') failures.push(`console: ${m.text()}`); });
  await page.goto(file);

  // Top-level `let` bindings (appState, ui) are only reachable through a global (indirect) eval.
  const ev = (expr) => page.evaluate((e) => (0, eval)(e), expr);

  const checkText = async (where) => {
    const text = await page.evaluate(() => document.body.innerText);
    for (const bad of ['NaN', 'undefined', '[object Object]']) {
      if (text.includes(bad)) failures.push(`${where}: visible "${bad}"`);
    }
  };

  const states = await page.$$eval('#stateBar .state-btn', (b) => b.map((x) => x.textContent.trim()));
  if (states.length < 5) failures.push(`expected 5 states, got ${states.length}`);
  const tabs = ['raceday', 'card', 'exotics', 'runner', 'results', 'record'];
  for (const st of states) {
    await page.evaluate((s) => selectState(s), st);
    for (const t of tabs) {
      await page.evaluate((x) => switchTab(x), t);
      await checkText(`${st}/${t}`);
    }
  }

  // Probabilities must be real numbers and sum to ~1 in every race.
  const sums = await ev(
    'Object.values(appState.meetings).flatMap((m) => m.races.map((r) => scoreRace(m, r).reduce((a, x) => a + x.pWin, 0)))');
  sums.forEach((s, i) => { if (!(Math.abs(s - 1) < 1e-6)) failures.push(`race ${i}: pWin sum ${s}`); });

  // Opening a race from the fixtures list must open that race, even with the filter hiding earlier ones.
  await page.evaluate(() => { selectState('VIC'); switchTab('raceday'); });
  await page.click('.race-item >> nth=1');
  const opened = await ev('appState.meetings[ui.state].races[ui.raceIndex].raceId');
  if (opened !== 'VIC-R7') failures.push(`openRace opened ${opened}, expected VIC-R7`);

  // Live TAB feed (normalised mock written by scripts/tab-test.mjs): replaces the sample slate, settles from the
  // real result, learns ratings once, keeps scratchings out of the probabilities.
  const live = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'live-sample.json'), 'utf8'));
  await page.evaluate((l) => window.parlineApplyLive(l), live);
  await page.evaluate((l) => window.parlineApplyLive(l), live); // a refresh must not learn twice
  const st = await ev(`({
    keys: Object.keys(appState.meetings), mode: appState.mode,
    wl: computeWinLossAnalysis(),
    ratings: Object.keys(appState.ratings).length,
    charlie: appState.ratings['charlie sun'],
    r2: scoreRace(appState.meetings.NSW, appState.meetings.NSW.races[1]).map(x => [x.name, x.scratched, x.pWin, x.tier]),
  })`);
  if (st.mode !== 'live' || st.keys.join() !== 'NSW,VIC') failures.push(`live meetings wrong: ${st.mode} ${st.keys}`);
  if (st.wl.settledRaces !== 1 || st.wl.rows[0].winnerName !== 'Charlie Sun') failures.push(`live record wrong: ${JSON.stringify(st.wl.rows)}`);
  if (st.ratings !== 3 || !st.charlie || st.charlie.n !== 1) failures.push(`ratings learned wrong: ${st.ratings} ${JSON.stringify(st.charlie)}`);
  const fox = st.r2.find((x) => x[0] === 'Foxtrot');
  if (!fox || !fox[1] || fox[2] !== 0) failures.push(`scratched runner still scored: ${JSON.stringify(fox)}`);
  if (st.r2.find((x) => x[0] === 'Hotel Lima')[3] !== 'No bet') failures.push('unpriced runner got a bet tier');
  const liveSums = await ev('Object.values(appState.meetings).flatMap((m) => m.races.filter(r => r.runners.length).map((r) => scoreRace(m, r).reduce((a, x) => a + x.pWin, 0)))');
  liveSums.forEach((s, i) => { if (!(Math.abs(s - 1) < 1e-6)) failures.push(`live race ${i}: pWin sum ${s}`); });
  for (const s of ['NSW', 'VIC']) {
    await page.evaluate((x) => selectState(x), s);
    for (const t of tabs) { await page.evaluate((x) => switchTab(x), t); await checkText(`live ${s}/${t}`); }
  }
  // Charlie Sun runs again in R2: it must start from its learned rating.
  const carried = await ev(`appState.meetings.NSW.races[1].runners.find(r => r.name === 'Charlie Sun').formScore === appState.ratings['charlie sun'].mu`);
  if (!carried) failures.push('learned rating not used for the next start');
  await page.evaluate(() => runWeeklyOptimizationLoop());
  for (const t of tabs) { await page.evaluate((x) => switchTab(x), t); await checkText(`post-opt/${t}`); }

  // Next day: yesterday's settled race moves to history and still counts; no metro racing renders an empty day.
  await page.evaluate(() => window.parlineApplyLive({ source: 'TAB', date: '2026-12-06', fetchedAt: new Date().toISOString(), meetings: [] }));
  const nextDay = await ev('({ n: Object.keys(appState.meetings).length, rec: computeWinLossAnalysis().settledRaces, mode: appState.mode })');
  if (nextDay.n !== 0 || nextDay.rec !== 1 || nextDay.mode !== 'live') failures.push(`next day wrong: ${JSON.stringify(nextDay)}`);
  for (const t of tabs) { await page.evaluate((x) => switchTab(x), t); await checkText(`empty day/${t}`); }
  await page.evaluate((l) => window.parlineApplyLive(l), live);

  // CSV import with a quoted comma and CRLF line endings.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'parline-'));
  const csv = path.join(tmp, 'card.csv');
  fs.writeFileSync(csv, 'state,venue,classLabel,raceNumber,raceName,name,marketOdds,formScore\r\n' +
    'NSW,Randwick,Group 1,5,"Smoke Stakes, 1400m",Alpha,2.5,95\r\nNSW,Randwick,Group 1,5,"Smoke Stakes, 1400m",Beta,3.5,93\r\n');
  await page.evaluate(() => openImportModal());
  await page.setInputFiles('#cardFileInput', csv);
  await page.evaluate(() => processUploadedFiles());
  await page.waitForFunction(() => /Imported/.test(document.getElementById('importStatus').textContent));
  const imported = await ev('appState.meetings.NSW.races.find((r) => r.num === 5)');
  if (!imported || imported.name !== 'Smoke Stakes, 1400m' || imported.runners.length !== 2) {
    failures.push(`CSV import wrong: ${JSON.stringify(imported && { name: imported.name, n: imported.runners.length })}`);
  }
  await page.evaluate(() => { closeImportModal(); selectState('NSW'); switchTab('raceday'); });
  await checkText('after import');

  if (shotArg > 0) {
    await page.evaluate(() => { resetToDefaultData(); selectState('WA'); switchTab('raceday'); });
    await page.screenshot({ path: process.argv[shotArg + 1], fullPage: false });
  }
  await browser.close();
  if (failures.length) {
    console.error('SMOKE FAILED:\n' + [...new Set(failures)].join('\n'));
    process.exit(1);
  }
  console.log(`smoke ok: ${states.length} states x ${tabs.length} tabs, ${sums.length} races scored`);
})();
