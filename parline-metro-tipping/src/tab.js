/**
 * Daily race feed from TAB's public racing API (api.beta.tab.com.au, tab-info-service).
 *
 * TAB only answers requests from Australian connections (elsewhere it returns an HTML "unavailable from your
 * location" page), so the phone fetches it directly rather than a server or GitHub workflow. The API is
 * unofficial and undocumented: every field is read defensively, and a response that is not the expected JSON
 * throws a clear error instead of producing an empty or broken card.
 *
 * Output (one object per qualifying meeting) is the shape web/parline.html consumes in applyLiveData():
 *   { date, fetchedAt, meetings: [{ key, state, venue, date, going, goingClass, trackShift, weather, rail,
 *     races: [{ raceId, num, name, classLabel, distance, jump, startTime, status, results, runners: [...] }] }] }
 */

const BASE = 'https://api.beta.tab.com.au/v1/tab-info-service/racing';
const JURISDICTION = 'NSW'; // any jurisdiction lists every Australian meeting; NSW is TAB's default

/** Metro and major city tracks (TAB meeting names are upper case). */
export const MAJOR_VENUES = new Set([
  'RANDWICK', 'ROYAL RANDWICK', 'ROSEHILL', 'ROSEHILL GARDENS', 'CANTERBURY', 'WARWICK FARM',
  'FLEMINGTON', 'CAULFIELD', 'MOONEE VALLEY', 'THE VALLEY', 'SANDOWN', 'SANDOWN HILLSIDE', 'SANDOWN LAKESIDE',
  'EAGLE FARM', 'DOOMBEN',
  'MORPHETTVILLE', 'MORPHETTVILLE PARKS',
  'ASCOT', 'BELMONT', 'BELMONT PARK',
  'BALLARAT', 'KENSINGTON', 'RANDWICK KENSINGTON',
]);

/**
 * True for a metro or major city track. Feeds spell venues differently ("RANDWICK", "Randwick-Kensington",
 * "Sandown-Lakeside"), so names are compared with hyphens as spaces and on whole words.
 */
export function isMajorVenue(name) {
  const n = ` ${String(name || '').toUpperCase().replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim()} `;
  for (const v of MAJOR_VENUES) if (n.includes(` ${v} `)) return true;
  return false;
}
const STATES = new Set(['NSW', 'VIC', 'QLD', 'SA', 'WA', 'TAS', 'ACT', 'NT']);

/** Today's racing date in Sydney (TAB's racing day), as YYYY-MM-DD. */
export function racingDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Australia/Sydney', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

async function getJson(url, fetchImpl, timeoutMs = 15000) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetchImpl(url, { headers: { Accept: 'application/json' }, signal: ctrl?.signal });
    const text = await res.text();
    if (/^\s*</.test(text)) {
      throw new Error(/unavailable from your location/i.test(text)
        ? 'TAB is only available from Australian connections'
        : `TAB returned a web page instead of data (HTTP ${res.status})`);
    }
    if (!res.ok) throw new Error(`TAB HTTP ${res.status}`);
    return JSON.parse(text);
  } catch (e) {
    if (e?.name === 'AbortError') throw new Error('TAB request timed out');
    throw e;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** Runs fn over items with at most `limit` in flight. */
async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

const num = (v, d = null) => {
  const n = Number(v);
  return v !== null && v !== '' && Number.isFinite(n) ? n : d;
};

/** "Good 4", "Soft 6", "Heavy 8" → going label, CSS class and the model's track shift (0 good … -3 heavy). */
export function parseGoing(raw) {
  const s = String(raw || '').trim().replace(/([A-Za-z])(\d)/, '$1 $2'); // "Good4" → "Good 4"
  if (!s) return { going: 'TBA', goingClass: 'going-good', trackShift: 0 };
  const label = s.replace(/^(\w)(\w*)/, (_, a, b) => a.toUpperCase() + b.toLowerCase());
  const rating = num((s.match(/(\d+)/) || [])[1]);
  let trackShift = 0;
  if (/heavy/i.test(s)) trackShift = -2.5 - Math.max(0, (rating ?? 8) - 8) * 0.25;
  else if (/soft/i.test(s)) trackShift = -0.5 - Math.max(0, (rating ?? 5) - 5) * 0.5;
  else if (/synth/i.test(s)) trackShift = 0;
  const goingClass = /heavy/i.test(s) ? 'going-heavy' : /soft/i.test(s) ? 'going-soft' : 'going-good';
  return { going: label, goingClass, trackShift: Number(trackShift.toFixed(2)) };
}

/**
 * A starting rating from the last-five-starts string (e.g. "x3121", newest last): recent placings score higher.
 * It only seeds horses the app has not rated yet; after that the app's Kalman ratings take over.
 */
export function formPrior(last5) {
  const digits = String(last5 || '').replace(/[^0-9x]/gi, '').slice(-5).split('');
  if (!digits.length) return 88.5;
  let total = 0, weight = 0;
  digits.forEach((ch, i) => {
    const w = i + 1; // newer starts weigh more
    const pos = ch.toLowerCase() === 'x' ? null : ch === '0' ? 10 : Number(ch);
    if (pos == null) return; // spell
    total += w * Math.max(0, 10 - pos);
    weight += w;
  });
  if (!weight) return 88.5;
  // A narrow 86 … ~91.4 band: placings alone are a weak signal, so the market carries most of a first start.
  return Number((86 + (total / weight) * 0.6).toFixed(1));
}

const SCRATCHED = /scratch/i;

function normaliseRunner(r, raceId) {
  const fixed = r.fixedOdds || {};
  const pari = r.parimutuel || {};
  const status = fixed.bettingStatus || r.bettingStatus || '';
  const scratched = SCRATCHED.test(status) || r.scratched === true || r.isScratched === true;
  const price = num(fixed.returnWin) || num(pari.returnWin) || null;
  const no = num(r.runnerNumber, 0);
  return {
    id: `${raceId}-${no}`,
    no,
    name: String(r.runnerName || `Runner ${no}`).trim(),
    barrier: num(r.barrierNumber, 0),
    weight: num(r.handicapWeight, 56.5),
    jockey: r.riderDriverName || 'TBA',
    trainer: r.trainerName || 'TBA',
    marketOdds: price && price > 1 ? price : null,
    last5: r.last5Starts || '',
    formPrior: formPrior(r.last5Starts),
    gear: r.gearChanges || 'Standard',
    scratched,
    finishPos: num(r.finishingPosition),
  };
}

const SETTLED = /paying|interim|final|resulted|closed/i;

function normaliseRace(detail, summary, meetingKey, date) {
  const d = detail || {};
  const s = summary || {};
  const numR = num(d.raceNumber ?? s.raceNumber, 0);
  const raceId = `${date}-${meetingKey}-R${numR}`;
  const runners = (Array.isArray(d.runners) ? d.runners : []).map((r) => normaliseRunner(r, raceId));

  // results: [[1st runner numbers], [2nd], [3rd], ...] (dead heats share a slot), else per-runner positions.
  const positions = {};
  if (Array.isArray(d.results)) {
    d.results.forEach((slot, i) => (Array.isArray(slot) ? slot : [slot]).forEach((n) => { positions[num(n)] = i + 1; }));
  }
  runners.forEach((r) => { if (r.finishPos == null && positions[r.no]) r.finishPos = positions[r.no]; });

  const status = String(d.raceStatus || s.raceStatus || 'Open');
  const abandoned = /abandon/i.test(status);
  const hasResult = runners.some((r) => r.finishPos === 1);
  return {
    raceId,
    num: numR,
    name: String(d.raceName || s.raceName || `Race ${numR}`).trim(),
    classLabel: String(d.raceClassConditions || s.raceClassConditions || d.raceClass || '').trim() || 'Metro',
    distance: num(d.raceDistance ?? s.raceDistance, 0),
    startTime: d.raceStartTime || s.raceStartTime || null,
    status: abandoned ? 'ABANDONED' : hasResult && SETTLED.test(status) ? 'SETTLED' : 'UPCOMING',
    tabStatus: status,
    runners,
  };
}

/**
 * Fetches today's metro/city races. `onlyMajor` keeps the venue filter; races are fetched with limited
 * concurrency (a Saturday is ~5 meetings × 9-10 races).
 */
export async function fetchDailyRaces({ date = racingDate(), fetchImpl = fetch, onlyMajor = true } = {}) {
  const q = `jurisdiction=${JURISDICTION}`;
  const list = await getJson(`${BASE}/dates/${date}/meetings?${q}&returnOffers=false&returnPromo=false`, fetchImpl);
  const meetings = (Array.isArray(list?.meetings) ? list.meetings : [])
    .filter((m) => (m.raceType || m.meetingType) === 'R')
    .filter((m) => STATES.has(String(m.location || '').toUpperCase()))
    .filter((m) => !onlyMajor || isMajorVenue(m.meetingName));

  const keysUsed = new Set();
  const out = await mapLimit(meetings, 2, async (m) => {
    const state = String(m.location).toUpperCase();
    const venue = String(m.meetingName).toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    let key = state;
    if (keysUsed.has(key)) key = `${state} ${venue.split(' ')[0].slice(0, 4).toUpperCase()}`;
    keysUsed.add(key);
    const mnemonic = m.venueMnemonic || m.meetingName;
    const summaries = Array.isArray(m.races) ? m.races : [];
    const races = await mapLimit(summaries, 4, async (s) => {
      const n = num(s.raceNumber);
      try {
        const detail = await getJson(
          `${BASE}/dates/${date}/meetings/R/${encodeURIComponent(mnemonic)}/races/${n}?${q}&returnPromo=false`, fetchImpl);
        return normaliseRace(detail, s, key.replace(/\s+/g, ''), date);
      } catch {
        return normaliseRace(null, s, key.replace(/\s+/g, ''), date); // card without runners; filled next refresh
      }
    });
    return {
      key,
      state,
      venue,
      date,
      ...parseGoing(m.trackCondition),
      weather: m.weatherCondition ? String(m.weatherCondition).toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : '—',
      rail: m.railPosition || '—',
      races: races.filter((r) => r.num > 0).sort((a, b) => a.num - b.num),
    };
  });

  return { source: 'TAB', date, fetchedAt: new Date().toISOString(), meetings: out.filter((m) => m.races.length) };
}
