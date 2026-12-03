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
  const browser = await chromium.launch();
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

  const before = await page.evaluate(() => computeWinLossAnalysis().settledRaces);
  await page.evaluate(() => captureNextFixturesAndSettle());
  await checkText('after sync');
  const after = await page.evaluate(() => computeWinLossAnalysis());
  if (after.settledRaces !== before) failures.push(`simulated settles leaked into W/L record (${before} → ${after.settledRaces})`);
  await page.evaluate(() => captureNextFixturesAndSettle());
  await page.evaluate(() => runWeeklyOptimizationLoop());
  for (const t of tabs) { await page.evaluate((x) => switchTab(x), t); await checkText(`post-opt/${t}`); }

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
