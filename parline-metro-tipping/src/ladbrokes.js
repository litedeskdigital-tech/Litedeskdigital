/**
 * Daily race feed from Ladbrokes Australia's public affiliate racing API (api.ladbrokes.com.au/affiliates/v1).
 * Unlike TAB it answers from outside Australia. It asks callers to identify themselves with `From` and
 * `X-Partner` headers. Output is the same normalised shape as src/tab.js, consumed by applyLiveData() in the page.
 */
import { formPrior, isMajorVenue, parseGoing, racingDate } from './tab.js';

const BASE = 'https://api.ladbrokes.com.au/affiliates/v1/racing';
const HEADERS = { Accept: 'application/json', From: 'parline-app', 'X-Partner': 'Parline Metro Tipping' };

async function getJson(url, fetchImpl, timeoutMs = 15000) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetchImpl(url, { headers: HEADERS, signal: ctrl?.signal });
    const text = await res.text();
    if (!res.ok) throw new Error(`Ladbrokes HTTP ${res.status}`);
    if (/^\s*</.test(text)) throw new Error('Ladbrokes returned a web page instead of data');
    return JSON.parse(text);
  } catch (e) {
    if (e?.name === 'AbortError') throw new Error('Ladbrokes request timed out');
    throw e;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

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
  return v !== null && v !== undefined && v !== '' && Number.isFinite(n) ? n : d;
};

/** Ladbrokes speed-map labels → the model's early-pace scale (1 leader … 5 backmarker). */
const PACE = { leader: 1, pace: 2, 'off pace': 2.5, midfield: 3, 'off midfield': 4, backmarker: 5 };
export function paceFromLabel(label) {
  return PACE[String(label || '').toLowerCase()] ?? 3;
}

function normaliseRunner(r, raceId, positions) {
  const no = num(r.runner_number, 0);
  const win = num(r.odds?.fixed_win);
  return {
    id: `${raceId}-${no}`,
    no,
    name: String(r.name || `Runner ${no}`).trim(),
    barrier: num(r.barrier, 0),
    weight: num(r.weight?.total, num(r.weight?.allocated, 56.5)),
    jockey: r.jockey || 'TBA',
    trainer: r.trainer_name || 'TBA',
    marketOdds: win && win > 1 ? win : null,
    last5: String(r.last_twenty_starts || '').slice(-5),
    formPrior: formPrior(r.last_twenty_starts),
    earlyPace: paceFromLabel(r.speedmap?.label),
    gear: r.gear || 'Standard',
    scratched: r.is_scratched === true,
    finishPos: positions[r.entrant_id] ?? positions[`#${no}`] ?? null,
  };
}

const SETTLED = /final|interim|paying|resulted/i;

function normaliseRace(detail, summary, meetingKey, date) {
  const race = detail?.race || {};
  const numR = num(race.race_number ?? summary.race_number, 0);
  const raceId = `${date}-${meetingKey}-R${numR}`;
  const positions = {};
  (Array.isArray(detail?.results) ? detail.results : []).forEach((x) => {
    const pos = num(x.position);
    if (!pos) return;
    if (x.entrant_id) positions[x.entrant_id] = pos;
    if (x.runner_number != null) positions[`#${x.runner_number}`] = pos;
  });
  const runners = (Array.isArray(detail?.runners) ? detail.runners : [])
    .filter((r) => r.primary_market !== false)
    .map((r) => normaliseRunner(r, raceId, positions));
  const status = String(race.status || summary.status || 'Open');
  const hasResult = runners.some((r) => r.finishPos === 1);
  return {
    raceId,
    num: numR,
    name: String(race.description || summary.name || `Race ${numR}`).trim(),
    classLabel: String(race.description || summary.name || '').match(/\(([^)]+)\)\s*$/)?.[1] || 'Metro',
    distance: num(race.distance ?? summary.distance, 0),
    startTime: summary.start_time || race.advertised_start_string || null,
    status: /abandon/i.test(status) ? 'ABANDONED' : hasResult && SETTLED.test(status) ? 'SETTLED' : 'UPCOMING',
    tabStatus: status,
    going: race.track_condition || summary.track_condition || null,
    rail: race.rail_position || null,
    runners,
  };
}

export async function fetchDailyRacesLadbrokes({ date = racingDate(), fetchImpl = fetch, onlyMajor = true } = {}) {
  const list = await getJson(
    `${BASE}/meetings?date_from=${date}&date_to=${date}&category=T&country=AUS&limit=200`, fetchImpl);
  const meetings = (Array.isArray(list?.data?.meetings) ? list.data.meetings : [])
    .filter((m) => m.category === 'T' && m.country === 'AUS')
    .filter((m) => !onlyMajor || isMajorVenue(m.name));

  const keysUsed = new Set();
  const out = await mapLimit(meetings, 2, async (m) => {
    const state = String(m.state || '').toUpperCase() || 'AUS';
    const venue = String(m.name).replace(/-/g, ' ');
    let key = state;
    if (keysUsed.has(key)) key = `${state} ${venue.split(' ')[0].slice(0, 4).toUpperCase()}`;
    keysUsed.add(key);
    const compactKey = key.replace(/\s+/g, '');
    const summaries = Array.isArray(m.races) ? m.races : [];
    const races = await mapLimit(summaries, 4, async (s) => {
      try {
        const detail = await getJson(`${BASE}/events/${encodeURIComponent(s.id)}`, fetchImpl);
        return normaliseRace(detail?.data, s, compactKey, date);
      } catch {
        return normaliseRace(null, s, compactKey, date); // card without runners; filled on the next refresh
      }
    });
    const firstOpen = races.find((r) => r.status === 'UPCOMING') || races[races.length - 1] || {};
    const going = parseGoing(firstOpen.going || m.track_condition);
    return {
      key,
      state,
      venue,
      date,
      ...going,
      weather: summaries.find((s) => s.weather)?.weather || '—',
      rail: firstOpen.rail || '—',
      races: races.filter((r) => r.num > 0).sort((a, b) => a.num - b.num),
    };
  });

  return { source: 'Ladbrokes', date, fetchedAt: new Date().toISOString(), meetings: out.filter((m) => m.races.length) };
}
