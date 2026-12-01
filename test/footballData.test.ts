import { describe, expect, it } from "vitest";
import { mergeMatches } from "../src/data/db";
import {
  fdSeasonCode,
  fdUrl,
  impliedFrom,
  mapNames,
  parseFdExtra,
  parseFdMain,
  parseOrgMatches,
  toDbMatches,
  ukToUtc,
} from "../src/data/footballData";
import { matchId, type Match } from "../src/data/types";
import { DEFAULT_PARAMS, runFilter } from "../src/ratings";
import { registerTeam } from "../src/teams";

const header =
  "﻿Div,Date,Time,HomeTeam,AwayTeam,FTHG,FTAG,FTR,HxG,AxG,AvgH,AvgD,AvgA,AvgCH,AvgCD,AvgCA";
const csv = [
  header,
  "E0,21/08/2026,20:00,Man City,Nott'm Forest,3,1,H,2.4,0.7,1.4,5,7,1.35,5.2,8",
  "E0,29/11/2026,16:30,Arsenal,Man City,2,2,D,1.92,1.1,2,3.6,3.7,2.05,3.7,3.3",
  "E1,28/11/2026,15:00,Sheffield Weds,West Brom,1,0,H,,,2.5,3.2,2.9,,,",
  "E1,06/12/2026,12:30,West Brom,Sheffield Weds,,,,,,2.1,3.3,3.5,,,",
  "SC1,01/12/2026,19:45,Morton,Ayr,,,,,,2.9,3.2,2.2,,,",
].join("\n");

describe("football-data.co.uk files", () => {
  it("builds season URLs", () => {
    expect(fdSeasonCode("2026-27")).toBe("2627");
    expect(fdUrl("2026-27", "E1")).toBe("https://www.football-data.co.uk/mmz4281/2627/E1.csv");
  });

  it("reads results, fixtures, xG and closing odds, and skips other divisions", () => {
    const rows = parseFdMain(csv);
    expect(rows).toHaveLength(4);
    expect(rows[0]).toMatchObject({ comp: "en.1", season: "2026-27", date: "2026-08-21", kickoff: "2026-08-21T19:00:00Z", home: "Man City", ft: { home: 3, away: 1 }, xg: { home: 2.4, away: 0.7 } });
    // Closing odds (1.35) win over the odds at publication (1.4, which would give 0.676).
    expect(rows[0]!.market!.home).toBeCloseTo(0.7, 3);
    expect(rows[1]!.kickoff).toBe("2026-11-29T16:30:00Z");
    expect(rows[2]).toMatchObject({ comp: "en.2", ft: { home: 1, away: 0 }, xg: undefined });
    expect(rows[3]).toMatchObject({ comp: "en.2", ft: undefined });
    expect(rows[3]!.market).toBeDefined();
  });

  it("converts UK kick-off times to UTC across the clock changes", () => {
    expect(ukToUtc("2026-07-15", "15:00")).toBe("2026-07-15T14:00:00Z");
    expect(ukToUtc("2026-12-26", "15:00")).toBe("2026-12-26T15:00:00Z");
    expect(ukToUtc("2026-03-29", "12:00")).toBe("2026-03-29T11:00:00Z");
    expect(ukToUtc("2026-10-25", "15:00")).toBe("2026-10-25T15:00:00Z");
    expect(ukToUtc("2026-10-01", "")).toBeUndefined();
  });

  it("removes the bookmaker margin", () => {
    const m = impliedFrom(2, 3.5, 4)!;
    expect(m.home + m.draw + m.away).toBeCloseTo(1, 2);
    expect(impliedFrom(0, 3, 3)).toBeNull();
  });

  it("reads the extra-league file for Austria from the first season on", () => {
    const text = ["Country,League,Season,Date,Time,Home,Away,HG,AG,Res,AvgCH,AvgCD,AvgCA", "Austria,Bundesliga,2022/2023,01/05/2023,17:00,A,B,1,0,H,2,3,4", "Austria,Bundesliga,2026/2027,30/11/2026,16:30,Salzburg,Rapid Vienna,2,1,H,1.6,4,5"].join("\n");
    const rows = parseFdExtra(text, "at.1", "2023-24");
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ comp: "at.1", season: "2026-27", home: "Salzburg", ft: { home: 2, away: 1 } });
  });

  it("reads football-data.org matches with the 90-minute score", () => {
    const rows = parseOrgMatches(
      { matches: [
        { utcDate: "2026-12-06T12:30:00Z", status: "TIMED", homeTeam: { name: "West Bromwich Albion FC" }, awayTeam: { name: "Sheffield Wednesday FC" }, score: { fullTime: { home: null, away: null } } },
        { utcDate: "2026-11-28T15:00:00Z", status: "FINISHED", homeTeam: { name: "Stoke City FC" }, awayTeam: { name: "West Ham United FC" }, score: { fullTime: { home: 0, away: 1 } } },
        { utcDate: "2026-11-29T15:00:00Z", status: "POSTPONED", homeTeam: { name: "A" }, awayTeam: { name: "B" } },
      ] },
      "en.2",
    );
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ kickoff: "2026-12-06T12:30:00Z", ft: undefined });
    expect(rows[1]).toMatchObject({ ft: { home: 0, away: 1 }, source: "football-data.org" });
  });
});

describe("matching club names", () => {
  const clubs = ["Manchester City FC", "Nottingham Forest FC", "Arsenal FC", "Sheffield Wednesday FC", "West Bromwich Albion FC", "Stoke City FC", "Wrexham AFC", "Hull City AFC"];
  const [city, forest, arsenal, weds, wba, stoke, wrexham, hull] = clubs.map((n) => registerTeam(n, "ENG").id);
  const m = (comp: string, date: string, home: string, away: string, ft?: [number, number]): Match => ({
    id: matchId(comp, "2026-27", "league", home!, away!),
    comp,
    season: "2026-27",
    date,
    stage: "league",
    home: home!,
    away: away!,
    ft: ft && { home: ft[0], away: ft[1] },
    source: "openfootball",
  });
  const db = [
    m("en.1", "2026-08-21", city!, forest!, [3, 1]),
    m("en.1", "2026-11-29", arsenal!, city!),
    m("en.2", "2026-08-15", weds!, wba!, [1, 1]),
    m("en.2", "2026-08-22", wrexham!, stoke!, [0, 0]),
    m("en.2", "2026-08-29", stoke!, wrexham!, [2, 0]),
    m("en.2", "2026-09-05", hull!, weds!, [1, 2]),
    m("en.2", "2026-09-12", wba!, stoke!, [0, 1]),
  ];

  it("matches by name tokens and aliases, and the rest by lining rows up with known fixtures", () => {
    const rows = parseFdMain(
      [
        header,
        "E0,21/08/2026,20:00,Man City,Nott'm Forest,3,1,H,,,,,,,,",
        "E1,15/08/2026,15:00,Sheffield Weds,West Brom,1,1,D,,,,,,,,",
        // "Red Dragons" matches nothing by name; it lines up with Wrexham twice, opposite Stoke.
        "E1,22/08/2026,15:00,Red Dragons,Stoke,0,0,D,,,,,,,,",
        "E1,29/08/2026,15:00,Stoke,Red Dragons,2,0,H,,,,,,,,",
        "E1,05/09/2026,15:00,Hull,Sheffield Weds,1,2,A,,,,,,,,",
      ].join("\n"),
    );
    const { map, report } = mapNames(rows, db, {});
    expect(map["en.1|Man City"]).toBe(city);
    expect(map["en.1|Nott'm Forest"]).toBe(forest);
    expect(map["en.2|Sheffield Weds"]).toBe(weds);
    expect(map["en.2|West Brom"]).toBe(wba);
    expect(map["en.2|Red Dragons"]).toBe(wrexham);
    expect(report.byVotes).toBe(1);
    expect(report.unmatched).toEqual([]);
  });

  it("finds a club that changed division among the country's other clubs", () => {
    const rows = parseFdMain([header, "E2,01/12/2026,19:45,Hull,Sheffield Weds,,,,,,2,3.4,3.6,,,"].join("\n").replace(/^E2/m, "E2"));
    const l1 = rows.map((r) => ({ ...r, comp: "en.3" }));
    const { map, report } = mapNames(l1, db, {});
    expect(map["en.3|Hull"]).toBe(hull);
    expect(map["en.3|Sheffield Weds"]).toBe(weds);
    expect(report.byCountry).toBe(2);
  });

  it("turns rows into database matches with the same ids, skipping unmatched clubs in covered seasons", () => {
    const rows = parseFdMain([header, "E0,29/11/2026,16:30,Arsenal,Man City,2,2,D,1.9,1.1,2,3.6,3.7,,,", "E0,30/11/2026,20:00,Nobody FC,Arsenal,1,0,H,,,,,,,,"].join("\n"));
    const { map } = mapNames(rows, db, {});
    const out = toDbMatches(rows, db, map);
    expect(out).toHaveLength(1);
    expect(out[0]!.id).toBe(db[1]!.id);
    expect(out[0]).toMatchObject({ ft: { home: 2, away: 2 }, xg: { home: 1.9, away: 1.1 }, source: "football-data.co.uk" });
    // Merged over openfootball's unplayed row: the result arrives; a later stale row keeps the extras.
    const merged = mergeMatches(db, out, [db[1]!]);
    const row = merged.find((x) => x.id === db[1]!.id)!;
    expect(row.ft).toEqual({ home: 2, away: 2 });
    expect(row.xg).toEqual({ home: 1.9, away: 1.1 });
  });
});

describe("second divisions", () => {
  it("start new Championship clubs below Premier League newcomers", () => {
    const [a, b, c, d] = ["Tier One A", "Tier One B", "Tier Two A", "Tier Two B"].map((n) => registerTeam(n, "ENG").id);
    const games: Match[] = [
      { id: "x1", comp: "en.1", season: "2026-27", date: "2026-08-01", stage: "league", home: a!, away: b!, ft: { home: 1, away: 1 }, source: "t" },
      { id: "x2", comp: "en.2", season: "2026-27", date: "2026-08-01", stage: "league", home: c!, away: d!, ft: { home: 1, away: 1 }, source: "t" },
    ];
    const s = runFilter(games, { [a!]: "ENG", [b!]: "ENG", [c!]: "ENG", [d!]: "ENG" }, DEFAULT_PARAMS);
    expect(s.teams[c!]!.attack.m).toBeLessThan(s.teams[a!]!.attack.m - 0.15);
  });
});
