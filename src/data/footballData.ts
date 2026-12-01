import { getTeam, registerTeam } from "../teams";
import { tokenMatches, tokens } from "./names";
import type { Fetcher } from "./openfootball";
import { LEAGUE_COUNTRY, matchId, type Match, type Score } from "./types";

/**
 * Domestic league results, fixtures, xG and bookmaker odds from football-data.co.uk's free CSV files (updated a few
 * times a week), plus football-data.org's API when a key is set. Both fill the gap openfootball leaves (its league
 * files stopped updating in September 2026) and add the Championship. Club names are matched to the database by
 * name tokens within each league, then by which openfootball fixtures the rows line up with.
 */
export const FD_BASE = "https://www.football-data.co.uk";

/** football-data.co.uk division code → our competition code. */
export const FD_DIVISIONS: Record<string, string> = {
  E0: "en.1",
  E1: "en.2",
  E2: "en.3",
  SP1: "es.1",
  D1: "de.1",
  I1: "it.1",
  F1: "fr.1",
  P1: "pt.1",
  N1: "nl.1",
  B1: "be.1",
  T1: "tr.1",
  SC0: "sco.1",
  G1: "gr.1",
};

/** Leagues in football-data.co.uk's "extra leagues" files (one file for all seasons). */
export const FD_EXTRA: Record<string, string> = { AUT: "at.1" };

export function fdSeasonCode(season: string): string {
  return `${season.slice(2, 4)}${season.slice(5, 7)}`;
}

export const fdUrl = (season: string, div: string) => `${FD_BASE}/mmz4281/${fdSeasonCode(season)}/${div}.csv`;
export const fdExtraUrl = (code: string) => `${FD_BASE}/new/${code}.csv`;
export const FD_FIXTURES_URL = `${FD_BASE}/fixtures.csv`;

/** One match as a source gives it, before club names are matched. */
export type ResultRow = {
  comp: string;
  season: string;
  date: string;
  kickoff?: string;
  home: string;
  away: string;
  ft?: Score;
  xg?: Score;
  market?: { home: number; draw: number; away: number };
  source: string;
};

/** RFC 4180-ish: quoted cells may hold commas and "" for a quote; a leading byte-order mark is dropped. */
export function parseCsv(text: string): Record<string, string>[] {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim() !== "");
  const split = (line: string) => {
    const cells: string[] = [];
    let cell = "";
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i]!;
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ",") {
        cells.push(cell);
        cell = "";
      } else cell += ch;
    }
    cells.push(cell);
    return cells.map((c) => c.trim());
  };
  const header = split(lines.shift() ?? "");
  return lines.map((l) => {
    const cells = split(l);
    return Object.fromEntries(header.map((h, i) => [h, cells[i] ?? ""]));
  });
}

/** "21/08/2026" or "21/08/26" → "2026-08-21". */
export function isoDate(dmy: string): string | null {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/.exec(dmy);
  if (!m) return null;
  const y = m[3]!.length === 2 ? `20${m[3]}` : m[3]!;
  return `${y}-${m[2]!.padStart(2, "0")}-${m[1]!.padStart(2, "0")}`;
}

/** UK local time → UTC ISO. British Summer Time runs from 01:00 UTC on the last Sunday of March to the last Sunday of October. */
export function ukToUtc(date: string, time: string): string | undefined {
  if (!/^\d{1,2}:\d{2}$/.test(time)) return undefined;
  const [y] = date.split("-").map(Number) as [number];
  const lastSunday = (month: number) => {
    const d = new Date(Date.UTC(y, month + 1, 0));
    return Date.UTC(y, month, d.getUTCDate() - d.getUTCDay(), 1);
  };
  const [h, min] = time.split(":").map(Number) as [number, number];
  const asUtc = Date.parse(`${date}T${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}:00Z`);
  const bst = asUtc - 3_600_000 >= lastSunday(2) && asUtc - 3_600_000 < lastSunday(9);
  return new Date(asUtc - (bst ? 3_600_000 : 0)).toISOString().replace(".000Z", "Z");
}

const num = (s: string | undefined) => (s === undefined || s === "" ? NaN : Number(s));

/** Margin-free chances from decimal odds; null unless all three are prices. */
export function impliedFrom(h: number, d: number, a: number): { home: number; draw: number; away: number } | null {
  if (!(h > 1 && d > 1 && a > 1)) return null;
  const sum = 1 / h + 1 / d + 1 / a;
  const r = (x: number) => Math.round((1 / x / sum) * 1000) / 1000;
  return { home: r(h), draw: r(d), away: r(a) };
}

/** Closing average odds when the file has them (results), else the average at publication (fixtures), else Bet365. */
function marketOf(r: Record<string, string>) {
  for (const [h, d, a] of [
    ["AvgCH", "AvgCD", "AvgCA"],
    ["AvgH", "AvgD", "AvgA"],
    ["B365H", "B365D", "B365A"],
  ] as const) {
    const m = impliedFrom(num(r[h]), num(r[d]), num(r[a]));
    if (m) return m;
  }
  return undefined;
}

/** Season label for a date: seasons start in July. */
export function seasonOf(date: string): string {
  const [y, m] = date.split("-").map(Number) as [number, number];
  const start = m >= 7 ? y : y - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, "0")}`;
}

/** Rows of a main-league results or fixtures file (Div, Date, Time, HomeTeam, AwayTeam, FTHG, FTAG, HxG, AxG, odds). */
export function parseFdMain(text: string, source = "football-data.co.uk"): ResultRow[] {
  const out: ResultRow[] = [];
  for (const r of parseCsv(text)) {
    const comp = FD_DIVISIONS[r.Div ?? ""];
    const date = isoDate(r.Date ?? "");
    if (!comp || !date || !r.HomeTeam || !r.AwayTeam) continue;
    const hg = num(r.FTHG);
    const ag = num(r.FTAG);
    const hx = num(r.HxG);
    const ax = num(r.AxG);
    out.push({
      comp,
      season: seasonOf(date),
      date,
      kickoff: ukToUtc(date, r.Time ?? ""),
      home: r.HomeTeam,
      away: r.AwayTeam,
      ft: Number.isInteger(hg) && Number.isInteger(ag) ? { home: hg, away: ag } : undefined,
      xg: Number.isFinite(hx) && Number.isFinite(ax) ? { home: hx, away: ax } : undefined,
      market: marketOf(r),
      source,
    });
  }
  return out;
}

/** Rows of an extra-league file (Country, League, Season, Date, Time, Home, Away, HG, AG, closing odds). */
export function parseFdExtra(text: string, comp: string, fromSeason: string): ResultRow[] {
  const out: ResultRow[] = [];
  for (const r of parseCsv(text)) {
    const date = isoDate(r.Date ?? "");
    if (!date || !r.Home || !r.Away) continue;
    const season = seasonOf(date);
    if (season < fromSeason) continue;
    const hg = num(r.HG);
    const ag = num(r.AG);
    out.push({
      comp,
      season,
      date,
      kickoff: ukToUtc(date, r.Time ?? ""),
      home: r.Home,
      away: r.Away,
      ft: Number.isInteger(hg) && Number.isInteger(ag) ? { home: hg, away: ag } : undefined,
      market: marketOf(r) ?? impliedFrom(num(r.PSCH), num(r.PSCD), num(r.PSCA)) ?? undefined,
      source: "football-data.co.uk",
    });
  }
  return out;
}

// ---------- football-data.org (optional, needs FOOTBALL_DATA_ORG_KEY) ----------

/** football-data.org competition code → ours; the free tier covers these. */
export const ORG_COMPETITIONS: Record<string, string> = {
  PL: "en.1",
  ELC: "en.2",
  PD: "es.1",
  BL1: "de.1",
  SA: "it.1",
  FL1: "fr.1",
  PPL: "pt.1",
  DED: "nl.1",
};

export const orgUrl = (code: string, seasonStartYear: number) =>
  `https://api.football-data.org/v4/competitions/${code}/matches?season=${seasonStartYear}`;

type OrgMatch = {
  utcDate?: string;
  status?: string;
  homeTeam?: { name?: string; shortName?: string };
  awayTeam?: { name?: string; shortName?: string };
  score?: { duration?: string; fullTime?: { home?: number | null; away?: number | null }; regularTime?: { home?: number | null; away?: number | null } };
};

export function parseOrgMatches(json: unknown, comp: string): ResultRow[] {
  const ms = (json as { matches?: OrgMatch[] } | null)?.matches ?? [];
  const out: ResultRow[] = [];
  for (const m of ms) {
    if (!m.utcDate || !m.homeTeam?.name || !m.awayTeam?.name) continue;
    if (m.status === "POSTPONED" || m.status === "CANCELLED") continue;
    const date = m.utcDate.slice(0, 10);
    // League games end in 90 minutes; regularTime is only given when a game went further.
    const s = m.score?.regularTime ?? m.score?.fullTime;
    const done = m.status === "FINISHED" && typeof s?.home === "number" && typeof s?.away === "number";
    out.push({
      comp,
      season: seasonOf(date),
      date,
      kickoff: m.utcDate.replace(".000Z", "Z"),
      home: m.homeTeam.name,
      away: m.awayTeam.name,
      ft: done ? { home: s!.home as number, away: s!.away as number } : undefined,
      source: "football-data.org",
    });
  }
  return out;
}

// ---------- Matching club names ----------

/** Abbreviations token matching cannot settle (football-data.co.uk spelling → openfootball-style name tokens). */
export const FD_ALIASES: Record<string, string> = {
  "Sheffield Weds": "Sheffield Wednesday",
  "Nott'm Forest": "Nottingham Forest",
  "Man United": "Manchester United",
  "Man City": "Manchester City",
  "QPR": "Queens Park Rangers",
  "West Brom": "West Bromwich Albion",
  "Ath Madrid": "Atletico Madrid",
  "Ath Bilbao": "Athletic Club",
  "Sociedad": "Real Sociedad",
  "Vallecano": "Rayo Vallecano",
  "Espanol": "Espanyol",
  "Ein Frankfurt": "Eintracht Frankfurt",
  "M'gladbach": "Borussia Monchengladbach",
  "FC Koln": "Koln",
  "Sp Lisbon": "Sporting Clube de Portugal",
  "Sp Braga": "Sporting Braga",
  "For Sittard": "Fortuna Sittard",
  "Paris SG": "Paris Saint-Germain",
};

function score(name: string, candidate: string): number {
  const a = tokens(FD_ALIASES[name] ?? name);
  const b = tokens(candidate);
  if (!a.length || !b.length) return 0;
  const ab = a.filter((t) => tokenMatches(t, b)).length / a.length;
  const ba = b.filter((t) => tokenMatches(t, a)).length / b.length;
  return ab === 1 ? 1 + ba : ab;
}

export type MapReport = { mapped: number; byVotes: number; byCountry: number; unmatched: { comp: string; name: string }[] };

/**
 * Club ids for each source name, per competition. Candidates are the clubs that play in that competition in the
 * database. Pass 1 keeps unambiguous full-token matches. Pass 2 lets rows line up with database matches on the same
 * date: with one side known, the other side's name votes for the club found there; two clear votes settle it. Pass 3
 * looks for a club that changed division among all the country's clubs.
 * `known` (from earlier runs) is used first and updated.
 */
export function mapNames(rows: ResultRow[], db: Match[], known: Record<string, string>): { map: Record<string, string>; report: MapReport } {
  const map: Record<string, string> = {};
  const report: MapReport = { mapped: 0, byVotes: 0, byCountry: 0, unmatched: [] };
  const key = (comp: string, name: string) => `${comp}|${name}`;
  const comps = [...new Set(rows.map((r) => r.comp))];
  for (const comp of comps) {
    const clubIds = [...new Set(db.filter((m) => m.comp === comp).flatMap((m) => [m.home, m.away]))];
    const names = [...new Set(rows.filter((r) => r.comp === comp).flatMap((r) => [r.home, r.away]))];
    const taken = new Set<string>();
    for (const n of names) {
      const k = known[key(comp, n)];
      if (k && clubIds.includes(k)) {
        map[key(comp, n)] = k;
        taken.add(k);
      }
    }
    // Pass 1: every token matched, and clearly better than the runner-up.
    for (const n of names) {
      if (map[key(comp, n)]) continue;
      const ranked = clubIds
        .filter((id) => !taken.has(id))
        .map((id) => ({ id, s: score(n, getTeam(id).name) }))
        .filter((x) => x.s >= 1)
        .sort((x, y) => y.s - x.s);
      if (ranked[0] && (!ranked[1] || ranked[0].s - ranked[1].s > 0.2)) {
        map[key(comp, n)] = ranked[0].id;
        taken.add(ranked[0].id);
      }
    }
    // Pass 2: votes from rows that line up with database matches on the same date.
    const byDate = new Map<string, Match[]>();
    for (const m of db) if (m.comp === comp) byDate.set(m.date, [...(byDate.get(m.date) ?? []), m]);
    for (let round = 0; round < 3; round += 1) {
      const votes = new Map<string, Map<string, number>>();
      const vote = (n: string, id: string) => {
        const v = votes.get(n) ?? new Map<string, number>();
        v.set(id, (v.get(id) ?? 0) + 1);
        votes.set(n, v);
      };
      for (const r of rows) {
        if (r.comp !== comp) continue;
        const h = map[key(comp, r.home)];
        const a = map[key(comp, r.away)];
        if ((h && a) || (!h && !a)) continue;
        for (const m of byDate.get(r.date) ?? []) {
          if (h && m.home === h && !taken.has(m.away)) vote(r.away, m.away);
          if (a && m.away === a && !taken.has(m.home)) vote(r.home, m.home);
        }
      }
      let added = 0;
      for (const [n, v] of votes) {
        const [best, second] = [...v].sort((x, y) => y[1] - x[1]);
        if (!best || best[1] < 2 || (second && second[1] * 2 > best[1]) || taken.has(best[0])) continue;
        map[key(comp, n)] = best[0];
        taken.add(best[0]);
        report.byVotes += 1;
        added += 1;
      }
      if (!added) break;
    }
    // Pass 3: clubs that moved between divisions (Leicester down to League One, a promoted Championship side) are in
    // the database under another competition: an unambiguous full-token match among the country's clubs.
    const country = LEAGUE_COUNTRY[comp] ?? "";
    const national = [...new Set(db.flatMap((m) => [m.home, m.away]))].filter((id) => !taken.has(id) && getTeam(id).country === country);
    for (const n of names) {
      if (map[key(comp, n)]) continue;
      const ranked = national
        .filter((id) => !taken.has(id))
        .map((id) => ({ id, s: score(n, getTeam(id).name) }))
        .filter((x) => x.s >= 1)
        .sort((x, y) => y.s - x.s);
      if (ranked[0] && (!ranked[1] || ranked[0].s - ranked[1].s > 0.2)) {
        map[key(comp, n)] = ranked[0].id;
        taken.add(ranked[0].id);
        report.byCountry += 1;
      }
    }
    for (const n of names) if (!map[key(comp, n)]) report.unmatched.push({ comp, name: n });
  }
  report.mapped = Object.keys(map).length;
  return { map, report };
}

/**
 * Database matches from source rows. A club not matched is registered as new only for a league-season with no
 * database matches at all (nothing to collide with); otherwise its rows are skipped and reported, because it almost
 * certainly exists under another spelling.
 */
export function toDbMatches(rows: ResultRow[], db: Match[], map: Record<string, string>): Match[] {
  const covered = new Set(db.map((m) => `${m.comp}/${m.season}`));
  const out: Match[] = [];
  const idOf = (r: ResultRow, name: string) => {
    const k = map[`${r.comp}|${name}`];
    if (k) return k;
    if (covered.has(`${r.comp}/${r.season}`)) return null;
    const id = registerTeam(name, LEAGUE_COUNTRY[r.comp] ?? "").id;
    map[`${r.comp}|${name}`] = id;
    return id;
  };
  for (const r of rows) {
    const home = idOf(r, r.home);
    const away = idOf(r, r.away);
    if (!home || !away || home === away) continue;
    out.push({
      id: matchId(r.comp, r.season, "league", home, away),
      comp: r.comp,
      season: r.season,
      date: r.date,
      kickoff: r.kickoff,
      stage: "league",
      home,
      away,
      ft: r.ft,
      xg: r.xg,
      market: r.market,
      source: r.source,
    });
  }
  return out;
}

/** Fetches football-data.co.uk: this season's files every run, earlier seasons once (when the database has none). */
export async function fetchFootballData(
  seasons: string[],
  have: Set<string>,
  fetcher: Fetcher,
): Promise<{ rows: ResultRow[]; loaded: string[]; missing: string[] }> {
  const current = seasons.at(-1)!;
  const rows: ResultRow[] = [];
  const loaded: string[] = [];
  const missing: string[] = [];
  for (const season of seasons) {
    for (const [div, comp] of Object.entries(FD_DIVISIONS)) {
      if (season !== current && have.has(`${comp}/${season}`)) continue;
      const text = await fetcher(fdUrl(season, div));
      if (text) {
        rows.push(...parseFdMain(text));
        loaded.push(`${comp} ${season}`);
      } else missing.push(`${comp} ${season}`);
    }
  }
  for (const [code, comp] of Object.entries(FD_EXTRA)) {
    const text = await fetcher(fdExtraUrl(code));
    if (text) {
      const all = parseFdExtra(text, comp, seasons[0]!);
      rows.push(...all.filter((r) => r.season === current || !have.has(`${comp}/${r.season}`)));
      loaded.push(`${comp} (all seasons)`);
    } else missing.push(`${comp}`);
  }
  const fixtures = await fetcher(FD_FIXTURES_URL);
  if (fixtures) {
    rows.push(...parseFdMain(fixtures).filter((r) => r.season === current));
    loaded.push("fixtures");
  }
  return { rows, loaded, missing };
}
