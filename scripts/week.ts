/**
 * Predictions for one competition's unplayed fixtures in a date range, from the committed model files.
 *
 *   tsx scripts/week.ts <comp> [from YYYY-MM-DD] [to YYYY-MM-DD]     e.g. tsx scripts/week.ts en.3 2026-12-01 2026-12-07
 *
 * Columns: date, kick-off (UTC), match, home/draw/away %, bookmakers' % (when known), pick and range (★ = high
 * probability), likeliest margin and score, expected goals, over 2.5 %, both teams score %, bonus scorer,
 * first goal home/away %, favourite wins after conceding first %, confidence.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { hydrateTeams, type Db } from "../src/data/db";
import { generatePrediction } from "../src/predict";
import type { Params, State } from "../src/ratings";
import { parsePlayersCsv } from "../src/scorers";

const ROOT = join(import.meta.dirname, "..");
const read = <T>(p: string) => JSON.parse(readFileSync(join(ROOT, p), "utf8")) as T;
const [comp = "en.1", from = new Date().toISOString().slice(0, 10), to = "9999-12-31"] = process.argv.slice(2);

const db = read<Db>("data/matches.json");
hydrateTeams(db);
const countries = Object.fromEntries(Object.entries(db.teams).map(([id, t]) => [id, t.country]));
const model = { state: read<State>("model/state.json"), params: read<Params>("model/params.json"), countries };
const playersPath = join(ROOT, "data/players.csv");
const players = existsSync(playersPath) ? parsePlayersCsv(readFileSync(playersPath, "utf8")) : undefined;

const pct = (x: number) => Math.round(x * 100);
const ms = db.matches
  .filter((m) => m.comp === comp && !m.ft && m.date >= from && m.date <= to)
  .sort((a, b) => ((a.kickoff ?? a.date) < (b.kickoff ?? b.date) ? -1 : 1));
for (const m of ms) {
  const q = generatePrediction({ match: m, model, players, seed: 1 });
  const w = q.winner;
  const f = q.scenarios.favourite;
  console.log(
    [
      m.date,
      (m.kickoff ?? "").slice(11, 16),
      `${q.homeShort} v ${q.awayShort}`,
      `${pct(q.fullTime.home)}/${pct(q.fullTime.draw)}/${pct(q.fullTime.away)}`,
      m.market ? `${pct(m.market.home)}/${pct(m.market.draw)}/${pct(m.market.away)}` : "-",
      `${w.side === "home" ? q.homeShort : q.awayShort} ${pct(w.pWin)} (${pct(w.pWinCi[0])}-${pct(w.pWinCi[1])})${w.isHighProbability ? " ★" : ""}`,
      q.mostLikelyMargin.label,
      q.mostLikelyScore,
      `${q.xgHome.toFixed(2)}-${q.xgAway.toFixed(2)}`,
      pct(q.pOver25),
      pct(q.pBtts),
      q.bonusScorer ? `${q.bonusScorer.name} ${pct(q.bonusScorer.pAnytime)}` : "-",
      `${pct(q.scenarios.firstGoal.home)}/${pct(q.scenarios.firstGoal.away)}`,
      pct(f.winsIfConcedesFirst),
      q.confidence,
    ].join(" | "),
  );
}
console.log(`${ms.length} fixtures; ratings as of ${model.state.asOf}`);
