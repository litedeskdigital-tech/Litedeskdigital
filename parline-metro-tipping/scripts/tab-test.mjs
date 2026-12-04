// Tests src/tab.js against the mock TAB API: filtering, scratchings, unpriced runners, results, going and the
// geo-block page. Writes the normalised feed to scripts/fixtures/live-sample.json for the page smoke test.
// Usage: node scripts/tab-test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { fetchDailyRaces, parseGoing, formPrior, racingDate } from '../src/tab.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const { mockTab } = createRequire(import.meta.url)('./fixtures/tab-mock.cjs');
const date = '2026-12-05';

const live = await fetchDailyRaces({ date, fetchImpl: mockTab(date) });
assert.equal(live.date, date);
assert.deepEqual(live.meetings.map((m) => m.key), ['NSW', 'VIC'], 'country and greyhound meetings filtered out');

const ran = live.meetings[0];
assert.equal(ran.venue, 'Randwick');
assert.equal(ran.going, 'Soft 6');
assert.ok(ran.trackShift < 0, 'soft track shifts the model');
const [r1, r2] = ran.races;
assert.equal(r1.status, 'SETTLED');
assert.deepEqual(r1.runners.map((r) => [r.name, r.finishPos]), [['Alpha Star', 2], ['Bravo Kid', 3], ['Charlie Sun', 1], ['Delta Rose', null]]);
assert.equal(r2.status, 'UPCOMING');
assert.equal(r2.runners.find((r) => r.name === 'Foxtrot').scratched, true, 'late scratching detected');
assert.equal(r2.runners.find((r) => r.name === 'Hotel Lima').marketOdds, null, 'unpriced runner has no price');
const fle = live.meetings[1];
assert.equal(fle.races.length, 2, 'race with a failed detail request is kept');
assert.equal(fle.races[1].runners.length, 0);

assert.deepEqual(parseGoing('HEAVY 10'), { going: 'Heavy 10', goingClass: 'going-heavy', trackShift: -3 });
assert.equal(parseGoing('').going, 'TBA');
assert.ok(formPrior('11111') > formPrior('99999'));
assert.match(racingDate(new Date('2026-12-05T20:00:00Z')), /^2026-12-06$/, 'racing date is Sydney time');

await assert.rejects(
  fetchDailyRaces({ date, fetchImpl: async () => ({ ok: true, status: 200, text: async () => '<html>tab.com.au is unavailable from your location</html>' }) }),
  /only available from Australian connections/,
);

// --- Ladbrokes (primary source; works outside Australia) and the combined source with TAB fallback ---
const { fetchDailyRacesLadbrokes, paceFromLabel } = await import('../src/ladbrokes.js');
const { fetchLiveRaces } = await import('../src/live.js');
const { isMajorVenue } = await import('../src/tab.js');
const { mockLadbrokes } = createRequire(import.meta.url)('./fixtures/ladbrokes-mock.cjs');
const lad = await fetchDailyRacesLadbrokes({ date, fetchImpl: mockLadbrokes(date) });
assert.equal(lad.source, 'Ladbrokes');
assert.deepEqual(lad.meetings.map((m) => [m.key, m.venue]), [['NSW', 'Randwick Kensington']], 'country and harness filtered');
const [l1, l2] = lad.meetings[0].races;
assert.equal(l1.status, 'SETTLED');
assert.equal(l1.runners.find((r) => r.finishPos === 1).name, 'Cove');
assert.equal(l2.status, 'UPCOMING');
assert.equal(l2.classLabel, 'Bm64');
assert.equal(l2.runners.length, 5, 'non-primary market rows dropped');
assert.equal(l2.runners.find((r) => r.name === 'Fern').scratched, true);
assert.equal(l2.runners.find((r) => r.name === 'Hush').marketOdds, null);
assert.equal(lad.meetings[0].going, 'Soft 5', 'going from the next open race');
assert.equal(paceFromLabel('Leader'), 1);
assert.equal(paceFromLabel('invalid settling lengths'), 3);
assert.ok(isMajorVenue('Randwick-Kensington') && isMajorVenue('SANDOWN-LAKESIDE') && !isMajorVenue('Mudgee'));
// Ladbrokes down → TAB answers; both down → one combined message.
const viaTab = await fetchLiveRaces({ date, fetchImpl: async (url, o) => (url.includes('ladbrokes')
  ? { ok: false, status: 503, text: async () => '' } : mockTab(date)(url, o)) });
assert.equal(viaTab.source, 'TAB');
await assert.rejects(fetchLiveRaces({ date, fetchImpl: async () => ({ ok: false, status: 503, text: async () => '' }) }),
  /No race feed reachable \(Ladbrokes: Ladbrokes HTTP 503; TAB: TAB HTTP 503\)/);
console.log(`ladbrokes ok: ${lad.meetings[0].races.length} races; fallback ok`);

// Fixed timestamp so the committed fixture is reproducible (CI checks it is up to date).
fs.writeFileSync(path.join(here, 'fixtures', 'live-sample.json'),
  JSON.stringify({ ...live, fetchedAt: `${date}T00:00:00.000Z` }, null, 1));
console.log(`tab ok: ${live.meetings.length} meetings, ${live.meetings.reduce((a, m) => a + m.races.length, 0)} races`);
