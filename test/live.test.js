import { describe, expect, it } from "vitest";
import { fetchLive, inPlay, matchLive, minuteOf, nameScore, parseEspn, parseUefa } from "../mobile/live.js";

const espn = {
  events: [
    {
      date: "2026-12-02T19:30Z",
      status: { displayClock: "67'", type: { state: "in", name: "STATUS_SECOND_HALF", shortDetail: "67'" } },
      competitions: [{ competitors: [
        { homeAway: "home", score: "1", team: { displayName: "Manchester City", shortDisplayName: "Man City" } },
        { homeAway: "away", score: "0", team: { displayName: "Leeds United", shortDisplayName: "Leeds" } },
      ] }],
    },
    {
      date: "2026-12-02T19:30Z",
      status: { displayClock: "90'+8'", type: { state: "post", name: "STATUS_FULL_TIME", shortDetail: "FT" } },
      competitions: [{ competitors: [
        { homeAway: "home", score: "2", team: { displayName: "Chelsea", shortDisplayName: "Chelsea" } },
        { homeAway: "away", score: "1", team: { displayName: "Crystal Palace", shortDisplayName: "C Palace" } },
      ] }],
    },
    {
      date: "2026-12-02T20:15Z",
      status: { displayClock: "45'+2'", type: { state: "in", name: "STATUS_HALFTIME", shortDetail: "HT" } },
      competitions: [{ competitors: [
        { homeAway: "home", score: "0", team: { displayName: "Manchester United", shortDisplayName: "Man United" } },
        { homeAway: "away", score: "0", team: { displayName: "Newcastle United", shortDisplayName: "Newcastle" } },
      ] }],
    },
  ],
};

const fx = (id, home, away, kickoff = "2026-12-02T19:30:00Z", comp = "en.1") => ({
  id,
  comp,
  kickoff,
  date: kickoff.slice(0, 10),
  home: { name: home, short: home },
  away: { name: away, short: away },
});

describe("live feeds", () => {
  it("reads ESPN states, minutes and scores", () => {
    const rows = parseEspn(espn, "en.1");
    expect(rows.map((r) => [r.state, r.minute, r.score])).toEqual([
      ["in", 67, { home: 1, away: 0 }],
      ["ft", undefined, { home: 2, away: 1 }],
      ["ht", 45, { home: 0, away: 0 }],
    ]);
    expect(minuteOf("90'+8'")).toBe(98);
    expect(minuteOf("12'")).toBe(12);
  });

  it("reads UEFA live rows", () => {
    const [r] = parseUefa([{ status: "LIVE", minute: { normal: 52, injury: 0 }, score: { total: { home: 2, away: 1 } }, homeTeam: { internationalName: "Real Madrid" }, awayTeam: { internationalName: "Liverpool" }, kickOffTime: { dateTime: "2026-12-09T20:00:00Z" } }], "cl");
    expect(r).toMatchObject({ state: "in", minute: 52, score: { home: 2, away: 1 }, source: "UEFA" });
  });

  it("matches fixtures by names and kick-off, keeping the two Manchester clubs apart", () => {
    const rows = parseEspn(espn, "en.1");
    expect(nameScore("Manchester City FC", "Manchester United")).toBeLessThan(1);
    expect(matchLive(fx("a", "Manchester City FC", "Leeds United FC"), rows)?.score).toEqual({ home: 1, away: 0 });
    expect(matchLive(fx("b", "Newcastle United FC", "Manchester United FC", "2026-12-02T20:15:00Z"), rows)).toBeNull();
    expect(matchLive(fx("c", "Manchester United FC", "Newcastle United FC", "2026-12-02T20:15:00Z"), rows)?.state).toBe("ht");
    expect(matchLive(fx("d", "Chelsea FC", "Crystal Palace FC", "2026-12-05T15:00:00Z"), rows)).toBeNull();
  });
});

describe("in-play odds", () => {
  it("starts at the pre-match picture and settles on the score as time runs out", () => {
    const kick = inPlay(1.9, 1.0, { home: 0, away: 0 }, 0);
    expect(kick.home).toBeGreaterThan(kick.away);
    const late = inPlay(1.9, 1.0, { home: 0, away: 1 }, 85);
    expect(late.away).toBeGreaterThan(0.8);
    const done = inPlay(1.9, 1.0, { home: 2, away: 2 }, 98);
    expect(done.draw).toBeCloseTo(1, 6);
    expect(kick.home + kick.draw + kick.away).toBeCloseTo(1, 9);
  });
});

describe("fetchLive", () => {
  it("only asks about games around kick-off and maps the answers to fixture ids", async () => {
    const calls = [];
    const real = globalThis.fetch;
    globalThis.fetch = async (url) => {
      calls.push(String(url));
      return { ok: true, json: async () => (String(url).includes("espn") ? espn : []) };
    };
    try {
      const now = Date.parse("2026-12-02T20:40:00Z");
      const live = await fetchLive([fx("city", "Manchester City FC", "Leeds United FC"), fx("later", "Arsenal FC", "Spurs", "2026-12-05T15:00:00Z")], now);
      expect(Object.keys(live)).toEqual(["city"]);
      expect(live.city).toMatchObject({ state: "in", minute: 67, score: { home: 1, away: 0 }, source: "ESPN" });
      expect(calls).toEqual(["https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates=20261202"]);
      expect(await fetchLive([fx("later", "Arsenal FC", "Spurs", "2026-12-05T15:00:00Z")], now)).toEqual({});
    } finally {
      globalThis.fetch = real;
    }
  });
});
