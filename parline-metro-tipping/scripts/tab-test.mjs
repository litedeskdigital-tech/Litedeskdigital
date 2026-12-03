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

// Fixed timestamp so the committed fixture is reproducible (CI checks it is up to date).
fs.writeFileSync(path.join(here, 'fixtures', 'live-sample.json'),
  JSON.stringify({ ...live, fetchedAt: `${date}T00:00:00.000Z` }, null, 1));
console.log(`tab ok: ${live.meetings.length} meetings, ${live.meetings.reduce((a, m) => a + m.races.length, 0)} races`);
