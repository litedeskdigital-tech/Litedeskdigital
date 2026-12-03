/**
 * Live scores and in-play odds, fetched by the phone itself (no server), on pull-to-refresh and every minute while a
 * game is on. Sources, first answer wins per game:
 *   1. UEFA's match feed (official) for the Champions, Europa and Conference League;
 *   2. ESPN's public scoreboard for every competition the app lists;
 *   3. football-data.org, only when the app was built with EXPO_PUBLIC_FOOTBALL_DATA_KEY (free tier: 10 calls a minute
 *      shared by everyone using the app, so it is a fallback, not a default).
 * Live probabilities come from the model's own pre-match goal rates (xgHome/xgAway in the feed): goals still to come
 * are Poisson over the time left, added to the current score.
 */

/** Our competition code → ESPN league slug. */
export const ESPN_SLUGS = {
  cl: 'uefa.champions',
  el: 'uefa.europa',
  ecl: 'uefa.europa.conf',
  'en.1': 'eng.1',
  'en.2': 'eng.2',
  'en.3': 'eng.3',
  'es.1': 'esp.1',
  'de.1': 'ger.1',
  'it.1': 'ita.1',
  'fr.1': 'fra.1',
  'pt.1': 'por.1',
  'nl.1': 'ned.1',
  'be.1': 'bel.1',
  'tr.1': 'tur.1',
  'sco.1': 'sco.1',
  'gr.1': 'gre.1',
  'at.1': 'aut.1',
};

const UEFA_IDS = { cl: 1, el: 14, ecl: 2019 };
const ORG_CODES = { 'en.1': 'PL', 'en.2': 'ELC', 'es.1': 'PD', 'de.1': 'BL1', 'it.1': 'SA', 'fr.1': 'FL1', 'pt.1': 'PPL', 'nl.1': 'DED' };

/** A game counts as possibly live from kick-off until this long after it. */
export const LIVE_WINDOW_MS = 3 * 3600 * 1000;

// "City" and "United" stay: they are what tells Manchester City from Manchester United.
const NOISE = new Set(['fc', 'afc', 'cf', 'sc', 'sk', 'fk', 'ac', 'as', 'ssc', 'rc', 'cd', 'ud', 'sd', 'kv', 'vfb', 'vfl', 'sv', 'club', 'de', 'the', 'and']);
const SYNONYMS = { utd: 'united', nottm: 'nottingham', weds: 'wednesday' };
const tokens = (name) =>
  String(name)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter((t) => t && !NOISE.has(t))
    .map((t) => SYNONYMS[t] ?? t);

/** Share of one name's tokens found (as equal or prefix) in the other's, best direction; 0–1. */
export function nameScore(a, b) {
  const ta = tokens(a);
  const tb = tokens(b);
  if (!ta.length || !tb.length) return 0;
  const hit = (x, ys) => ys.some((y) => y === x || y.startsWith(x) || x.startsWith(y));
  return Math.max(ta.filter((t) => hit(t, tb)).length / ta.length, tb.filter((t) => hit(t, ta)).length / tb.length);
}

/** Minutes played from a clock like "67'", "45'+2'" or "90'+8'"; HT is 45. */
export function minuteOf(clock, detail) {
  if (/^HT$/i.test(String(detail || '').trim())) return 45;
  const m = /^(\d+)'?(?:\s*\+\s*(\d+)'?)?/.exec(String(clock || '').trim());
  if (!m) return undefined;
  return Number(m[1]) + (m[2] ? Number(m[2]) : 0);
}

/** One live row: { comp, kickoff, home, away, state: 'pre'|'in'|'ht'|'ft', minute, score: {home, away}, source }. */
export function parseEspn(json, comp) {
  const out = [];
  for (const e of json?.events ?? []) {
    const c = e.competitions?.[0];
    const home = c?.competitors?.find((x) => x.homeAway === 'home');
    const away = c?.competitors?.find((x) => x.homeAway === 'away');
    if (!home || !away) continue;
    const type = e.status?.type ?? {};
    const state = type.state === 'post' ? 'ft' : type.state === 'in' ? (type.name === 'STATUS_HALFTIME' ? 'ht' : 'in') : 'pre';
    if (type.name === 'STATUS_POSTPONED' || type.name === 'STATUS_CANCELED') continue;
    const hs = Number(home.score);
    const as = Number(away.score);
    out.push({
      comp,
      kickoff: e.date,
      home: home.team?.displayName ?? '',
      away: away.team?.displayName ?? '',
      homeAlt: home.team?.shortDisplayName ?? '',
      awayAlt: away.team?.shortDisplayName ?? '',
      state,
      minute: state === 'in' ? minuteOf(e.status?.displayClock, type.shortDetail) : state === 'ht' ? 45 : undefined,
      score: state === 'pre' || !Number.isFinite(hs) || !Number.isFinite(as) ? undefined : { home: hs, away: as },
      source: 'ESPN',
    });
  }
  return out;
}

export function parseUefa(rows, comp) {
  const out = [];
  for (const m of Array.isArray(rows) ? rows : []) {
    if (!m.homeTeam || !m.awayTeam) continue;
    const st = String(m.status || '').toUpperCase();
    const state = st === 'FINISHED' ? 'ft' : st === 'LIVE' ? (String(m.phase || '').toUpperCase().includes('HALF_TIME') ? 'ht' : 'in') : 'pre';
    // Live rows carry the score so far; regular (90-minute) once finished.
    const s = m.score?.regular ?? m.score?.total;
    out.push({
      comp,
      kickoff: m.kickOffTime?.dateTime,
      home: m.homeTeam.internationalName ?? '',
      away: m.awayTeam.internationalName ?? '',
      state,
      minute: state === 'in' ? Number(m.minute?.normal ?? 0) + Number(m.minute?.injury ?? 0) || undefined : state === 'ht' ? 45 : undefined,
      score: state === 'pre' || !s ? undefined : { home: Number(s.home), away: Number(s.away) },
      source: 'UEFA',
    });
  }
  return out;
}

export function parseOrg(json) {
  const out = [];
  const comps = Object.fromEntries(Object.entries(ORG_CODES).map(([k, v]) => [v, k]));
  for (const m of json?.matches ?? []) {
    const comp = comps[m.competition?.code];
    if (!comp || !m.homeTeam?.name || !m.awayTeam?.name) continue;
    const st = m.status;
    const state = st === 'FINISHED' ? 'ft' : st === 'PAUSED' ? 'ht' : st === 'IN_PLAY' ? 'in' : 'pre';
    const s = m.score?.regularTime ?? m.score?.fullTime;
    out.push({
      comp,
      kickoff: m.utcDate,
      home: m.homeTeam.name,
      away: m.awayTeam.name,
      state,
      minute: state === 'in' ? Number(m.minute) || undefined : state === 'ht' ? 45 : undefined,
      score: state === 'pre' || s?.home == null ? undefined : { home: s.home, away: s.away },
      source: 'football-data.org',
    });
  }
  return out;
}

const kickOf = (f) => Date.parse(f.kickoff ?? `${f.date}T12:00:00Z`);

/** The live row for a fixture: same competition, kick-off within 3 hours, both clubs' names agreeing. */
export function matchLive(f, rows) {
  let best = null;
  let bestScore = 0;
  for (const r of rows) {
    if (r.comp !== f.comp) continue;
    if (f.kickoff && r.kickoff && Math.abs(Date.parse(r.kickoff) - kickOf(f)) > 3 * 3600 * 1000) continue;
    const s = (t, a, b) => Math.max(nameScore(t.name, a), nameScore(t.short, a), b ? nameScore(t.name, b) : 0, b ? nameScore(t.short, b) : 0);
    const h = s(f.home, r.home, r.homeAlt);
    const a = s(f.away, r.away, r.awayAlt);
    // Most of a name must agree: one shared word ("United") is not enough to call two clubs the same.
    if (h >= 0.75 && a >= 0.75 && h + a > bestScore) {
      best = r;
      bestScore = h + a;
    }
  }
  return best;
}

function poisson(lam, max) {
  const p = [Math.exp(-lam)];
  for (let k = 1; k <= max; k += 1) p.push((p[k - 1] * lam) / k);
  return p;
}

/**
 * Home/draw/away at full time given the score now and the minute, from the pre-match expected goals: goals still to
 * come are Poisson with the rates scaled by the share of the 90 minutes left (stoppage time counts as played).
 */
export function inPlay(xgHome, xgAway, score, minute) {
  const left = Math.max(0, Math.min(1, (90 - Math.min(minute ?? 0, 90)) / 90));
  const ph = poisson(xgHome * left, 10);
  const pa = poisson(xgAway * left, 10);
  let home = 0;
  let draw = 0;
  let away = 0;
  for (let i = 0; i <= 10; i += 1) {
    for (let j = 0; j <= 10; j += 1) {
      const p = ph[i] * pa[j];
      const d = score.home + i - (score.away + j);
      if (d > 0) home += p;
      else if (d < 0) away += p;
      else draw += p;
    }
  }
  const t = home + draw + away;
  return { home: home / t, draw: draw / t, away: away / t };
}

const ymd = (ms) => new Date(ms).toISOString().slice(0, 10);

async function getJson(url, headers) {
  const res = await fetch(url, { headers: { Accept: 'application/json', ...headers } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/**
 * Live state for every fixture that could be on now or just finished (kick-off between 3 hours ago and 15 minutes
 * from now): { [fixtureId]: { state, minute, score, source, at } }. Only those competitions and days are fetched.
 * Errors from one source are skipped; the rest still answer.
 */
export async function fetchLive(fixtures, now = Date.now(), orgKey) {
  const due = fixtures.filter((f) => {
    const k = kickOf(f);
    return k <= now + 15 * 60 * 1000 && k >= now - LIVE_WINDOW_MS;
  });
  if (!due.length) return {};
  const comps = [...new Set(due.map((f) => f.comp))];
  const days = [...new Set(due.map((f) => ymd(kickOf(f))))];
  const rows = [];
  const jobs = [];
  for (const comp of comps) {
    if (UEFA_IDS[comp]) {
      for (const d of days) {
        jobs.push(
          getJson(`https://match.uefa.com/v5/matches?competitionId=${UEFA_IDS[comp]}&fromDate=${d}&toDate=${d}&order=ASC&offset=0&limit=50`)
            .then((j) => rows.push(...parseUefa(j, comp)))
            .catch(() => {}),
        );
      }
    }
    if (ESPN_SLUGS[comp]) {
      for (const d of days) {
        jobs.push(
          getJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${ESPN_SLUGS[comp]}/scoreboard?dates=${d.replace(/-/g, '')}`)
            .then((j) => rows.push(...parseEspn(j, comp)))
            .catch(() => {}),
        );
      }
    }
  }
  if (orgKey && comps.some((c) => ORG_CODES[c])) {
    jobs.push(
      getJson(`https://api.football-data.org/v4/matches?dateFrom=${days[0]}&dateTo=${days[days.length - 1]}`, { 'X-Auth-Token': orgKey })
        .then((j) => rows.push(...parseOrg(j)))
        .catch(() => {}),
    );
  }
  await Promise.all(jobs);
  // Official first, then ESPN, then football-data.org.
  const rank = { UEFA: 0, ESPN: 1, 'football-data.org': 2 };
  rows.sort((a, b) => rank[a.source] - rank[b.source]);
  const out = {};
  for (const f of due) {
    const r = matchLive(f, rows);
    if (r && r.state !== 'pre') out[f.id] = { state: r.state, minute: r.minute, score: r.score, source: r.source, at: new Date(now).toISOString() };
  }
  return out;
}
