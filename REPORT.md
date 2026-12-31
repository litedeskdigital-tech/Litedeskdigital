# Model report

Generated 2026-12-31. Ratings include results up to 2026-12-28. Parameter set v4 (tuned 2026-12-10).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 16 files, 2169 league results this season, UEFA player stats 2026-27: 2086 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 756 matches: model log loss 0.992, market 0.972 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 977; log loss 0.987 (1.099 = guessing); most-likely outcome right 52%
- High-probability picks: 243, won 72% (they average 72% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.986 over 976 games

Champions League only:

- Scored predictions: 63; log loss 0.997 (1.099 = guessing); most-likely outcome right 59%
- High-probability picks: 23, won 65% (they average 73% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.981 over 63 games

Europa League only:

- Scored predictions: 68; log loss 1.024 (1.099 = guessing); most-likely outcome right 54%
- High-probability picks: 22, won 55% (they average 70% predicted)
- Latest refreshed call (last update before kick-off): log loss 1.016 over 68 games

Conference League only:

- Scored predictions: 90; log loss 0.915 (1.099 = guessing); most-likely outcome right 58%
- High-probability picks: 35, won 74% (they average 75% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.921 over 90 games

| Predicted band | Mean predicted | Happened | n |
|---|---|---|---|
| 0–20% | 15% | 15% | 559 |
| 20–40% | 27% | 28% | 1499 |
| 40–60% | 49% | 47% | 602 |
| 60–80% | 68% | 68% | 228 |
| 80–100% | 85% | 84% | 43 |

## Walk-forward backtest (all history)

all 15457 matches log loss 0.991, accuracy 52%; Champions League 507 matches log loss 0.893, accuracy 60%

## Learning

- Last tuning check 2026-12-10: tuned — calibration slip: last 200 predictions log loss 1.060 vs expected 0.983 (z=2.16)
- Settings: drift 0.00005/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-27 RSC Anderlecht v Sint-Truidense VV (be.1): Drawn 2-2; the model gave the draw 21% and leaned RSC Anderlecht (55%). Ratings moved: RSC Anderlecht attack -0.004, defence -0.012; Sint-Truidense VV attack +0.011, defence +0.004.
- 2026-12-27 Mechelen v Zulte Waregem (be.1): Close call: the pick Zulte Waregem had only 40%; 2-1 was priced at 38%. Ratings moved: Mechelen attack +0.018, defence +0.005; Zulte Waregem attack -0.005, defence -0.019.
- 2026-12-27 KRC Genk v Lommel (be.1): Upset: KRC Genk were 64% to win (high-probability pick); Lommel won 0-1, an outcome priced at 17%. Ratings moved: KRC Genk attack -0.026, defence -0.005; Lommel attack +0.008, defence +0.052.
- 2026-12-27 Gil Vicente v Arouca (pt.1): Drawn 1-1; the model gave the draw 25% and leaned Gil Vicente (46%). Ratings moved: Gil Vicente attack -0.011, defence -0.004; Arouca attack +0.004, defence +0.010.
- 2026-12-27 Crystal Palace v Arsenal (en.1): Drawn 1-1; the model gave the draw 21% and leaned Arsenal (64%). Ratings moved: Crystal Palace attack -0.000, defence +0.011; Arsenal attack -0.010, defence +0.000.
- 2026-12-26 St. Johnstone v Aberdeen (sco.1): Close call: the pick St. Johnstone had only 44%; 2-3 was priced at 33%. Ratings moved: St. Johnstone attack +0.001, defence -0.022; Aberdeen attack +0.023, defence -0.001.
- 2026-12-26 Falkirk v Dundee United (sco.1): Close call: the pick Falkirk had only 45%; 0-1 was priced at 31%. Ratings moved: Falkirk attack -0.013, defence +0.004; Dundee United attack -0.004, defence +0.011.
- 2026-12-26 Celtic v Motherwell (sco.1): Drawn 1-1; the model gave the draw 15% and leaned Celtic (72%). Ratings moved: Celtic attack -0.009, defence +0.000; Motherwell attack -0.000, defence +0.012.
- 2026-12-26 Stevenage v Reading (en.3): Close call: the pick Stevenage had only 37%; 0-3 was priced at 36%. Ratings moved: Stevenage attack -0.017, defence -0.042; Reading attack +0.035, defence +0.015.
- 2026-12-26 Peterborough United v Wycombe Wanderers (en.3): Close call: the pick Wycombe Wanderers had only 41%; 2-1 was priced at 38%. Ratings moved: Peterborough United attack -0.003, defence +0.005; Wycombe Wanderers attack -0.005, defence +0.003.
- 2026-12-26 Oxford United v Plymouth Argyle (en.3): Close call: the pick Oxford United had only 54%; 0-2 was priced at 24%. Ratings moved: Oxford United attack -0.023, defence -0.018; Plymouth Argyle attack +0.017, defence +0.026.
- 2026-12-26 Mansfield Town v Barnsley (en.3): Close call: the pick Mansfield Town had only 49%; 1-3 was priced at 29%. Ratings moved: Mansfield Town attack +0.002, defence -0.018; Barnsley attack +0.017, defence -0.002.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2027-01-01 | en.1 | Leeds United v Everton | 52% / 25% / 23% | Leeds United 52% (38%–67%) | Leeds United by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Birmingham City v Portsmouth | 53% / 23% / 24% | Birmingham City 53% (39%–67%) | Birmingham City by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Bristol City v West Ham | 24% / 22% / 54% | West Ham 54% (40%–70%) | West Ham by 1 | 0–1 | – |
| 2027-01-01 | en.2 | Burnley v Sheffield United | 41% / 23% / 36% | Burnley 41% (27%–56%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | Derby County v Blackburn Rovers | 45% / 25% / 31% | Derby County 45% (31%–59%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | Middlesbrough v Preston North | 66% / 19% / 15% | Middlesbrough 66% (52%–79%) ★ | Middlesbrough by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Millwall v Wolverhampton Wanderers | 37% / 26% / 37% | Wolverhampton Wanderers 37% (25%–52%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | Norwich City v Lincoln City | 65% / 19% / 17% | Norwich City 65% (48%–80%) ★ | Norwich City by 3+ | 2–0 | – |
| 2027-01-01 | en.2 | Southampton v Cardiff City | 62% / 17% / 20% | Southampton 62% (45%–78%) ★ | Southampton by 3+ | 2–1 | – |
| 2027-01-01 | en.2 | Swansea City v Charlton Athletic | 57% / 23% / 21% | Swansea City 57% (42%–71%) | Swansea City by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Watford v Queens Park | 37% / 23% / 40% | Queens Park 40% (27%–56%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | West Bromwich v Stoke City | 54% / 24% / 22% | West Bromwich 54% (40%–68%) | West Bromwich by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Wrexham v Bolton Wanderers | 57% / 20% / 23% | Wrexham 57% (39%–74%) | Wrexham by 1 | 2–1 | – |
| 2027-01-02 | en.1 | Bournemouth v Villa | 40% / 23% / 37% | Bournemouth 40% (27%–55%) | Draw | 1–1 | Nicolas Jackson 29% |
| 2027-01-02 | en.1 | Arsenal v Ipswich Town | 77% / 14% / 8% | Arsenal 77% (65%–88%) ★ | Arsenal by 3+ | 2–0 | Viktor Gyökeres 50% |
| 2027-01-02 | en.1 | Brentford v Crystal Palace | 59% / 20% / 21% | Brentford 59% (44%–74%) | Brentford by 1 | 2–1 | Jean-Philippe Mateta 17% |
| 2027-01-02 | en.1 | Brighton & v Man Utd | 55% / 21% / 24% | Brighton & 55% (41%–70%) | Brighton & by 1 | 1–1 | Ibrahim Osman 30% |
| 2027-01-02 | en.1 | Liverpool v Coventry City | 69% / 16% / 15% | Liverpool 69% (55%–83%) ★ | Liverpool by 3+ | 2–1 | Dominik Szoboszlai 32% |
| 2027-01-02 | en.1 | Nottingham Forest v Fulham | 49% / 25% / 26% | Nottingham Forest 49% (35%–64%) | Draw | 1–0 | – |
| 2027-01-02 | en.1 | Sunderland v Hull City | 42% / 27% / 32% | Sunderland 42% (29%–56%) | Draw | 1–0 | Timur Tutierov 17% |
| 2027-01-02 | fr.1 | Monaco v OGC Nice | 61% / 19% / 20% | Monaco 61% (46%–76%) ★ | Monaco by 1 | 2–1 | Folarin Balogun 36% |
| 2027-01-02 | fr.1 | ES Troyes v Stade Rennais | 36% / 21% / 43% | Stade Rennais 43% (24%–64%) | Draw | 1–1 | Esteban Lepaul 25% |
| 2027-01-02 | fr.1 | Lorient v AJ Auxerre | 53% / 23% / 24% | Lorient 53% (37%–69%) | Lorient by 1 | 1–0 | – |
| 2027-01-02 | fr.1 | Le Mans v Olympique Lyonnais | 33% / 23% / 44% | Olympique Lyonnais 44% (27%–64%) | Draw | 1–1 | Corentin Tolisso 25% |
| 2027-01-02 | fr.1 | Lille v Strasbourg Alsace | 49% / 24% / 27% | Lille 49% (34%–63%) | Draw | 1–0 | Ayase Ueda 26% |
| 2027-01-02 | fr.1 | Paris v Le Havre | 62% / 21% / 17% | Paris 62% (46%–77%) ★ | Paris by 1 | 1–0 | – |
| 2027-01-02 | fr.1 | Stade Brestois v Olympique de | 40% / 22% / 38% | Stade Brestois 40% (25%–56%) | Draw | 1–1 | Amine Gouiri 28% |
| 2027-01-02 | fr.1 | Toulouse v Angers SCO | 61% / 22% / 17% | Toulouse 61% (45%–76%) ★ | Toulouse by 1 | 1–0 | – |
| 2027-01-03 | en.1 | Chelsea v Newcastle United | 44% / 22% / 34% | Chelsea 44% (28%–60%) | Draw | 1–1 | – |
| 2027-01-03 | en.1 | Man City v Tottenham Hotspur | 61% / 20% / 19% | Man City 61% (47%–75%) ★ | Man City by 1 | 1–0 | Erling Haaland 44% |
| 2027-01-03 | es.1 | Levante v Valencia | 42% / 24% / 34% | Levante 42% (27%–58%) | Draw | 1–1 | – |
| 2027-01-03 | es.1 | Málaga v Elche | 34% / 23% / 43% | Elche 43% (25%–64%) | Draw | 1–1 | – |
| 2027-01-03 | es.1 | Rayo Vallecano v Atlético | 25% / 24% / 51% | Atlético 51% (37%–67%) | Atlético by 1 | 0–1 | Julián Alvarez 36% |
| 2027-01-03 | es.1 | Celta de v Deportivo La | 50% / 24% / 26% | Celta de 50% (33%–67%) | Draw | 1–0 | Pablo Durán 20% |
| 2027-01-03 | es.1 | Espanyol de v Barça | 13% / 16% / 71% | Barça 71% (56%–85%) ★ | Barça by 3+ | 0–2 | Anthony Gordon 45% |
| 2027-01-03 | es.1 | Betis v Deportivo Alavés | 53% / 22% / 25% | Betis 53% (38%–68%) | Betis by 1 | 1–1 | Abde Ezzalzouli 25% |
| 2027-01-03 | es.1 | Real Madrid v Getafe | 84% / 11% / 5% | Real Madrid 84% (73%–92%) ★ | Real Madrid by 3+ | 2–0 | Kylian Mbappé 67% |
| 2027-01-03 | es.1 | Real Racing v Athletic Club | 31% / 21% / 48% | Athletic Club 48% (30%–69%) | Draw | 1–1 | – |
| 2027-01-03 | es.1 | Real Sociedad v CA Osasuna | 55% / 21% / 25% | Real Sociedad 55% (39%–71%) | Real Sociedad by 1 | 2–1 | Orri Óskarsson 26% |
| 2027-01-03 | es.1 | Villarreal v Sevilla | 58% / 20% / 23% | Villarreal 58% (43%–73%) | Villarreal by 1 | 2–1 | Georges Mikautadze 26% |
| 2027-01-03 | fr.1 | Lens v PSG | 19% / 19% / 62% | PSG 62% (47%–78%) ★ | PSG by 1 | 1–2 | Ousmane Dembélé 36% |
| 2027-01-03 | it.1 | Monza v Milan | 21% / 20% / 59% | Milan 59% (42%–77%) | Milan by 1 | 1–2 | Alphadjo Cisse 34% |
| 2027-01-03 | it.1 | ACF Fiorentina v SS Lazio | 31% / 23% / 46% | SS Lazio 46% (31%–64%) | Draw | 1–1 | – |
| 2027-01-03 | it.1 | Roma v Frosinone Calcio | 73% / 13% / 14% | Roma 73% (55%–88%) ★ | Roma by 3+ | 3–1 | Donyell Malen 54% |
| 2027-01-03 | it.1 | Bologna v Juventus | 28% / 24% / 49% | Juventus 49% (34%–65%) | Draw | 0–1 | Randal Kolo Muani 26% |
| 2027-01-03 | it.1 | Cagliari Calcio v Genoa CFC | 39% / 27% / 35% | Cagliari Calcio 39% (25%–53%) | Draw | 1–1 | – |
| 2027-01-03 | it.1 | Como v US Lecce | 74% / 16% / 10% | Como 74% (61%–87%) ★ | Como by 3+ | 2–0 | Tasos Douvikas 40% |
| 2027-01-03 | it.1 | Inter v US Sassuolo | 80% / 11% / 8% | Inter 80% (67%–91%) ★ | Inter by 3+ | 3–0 | Lautaro Martínez 39% |
| 2027-01-03 | it.1 | Parma Calcio v Napoli | 19% / 23% / 58% | Napoli 58% (44%–74%) | Napoli by 1 | 0–1 | Rasmus Højlund 29% |
| 2027-01-03 | it.1 | Torino v Venezia | 49% / 24% / 27% | Torino 49% (32%–66%) | Draw | 1–0 | – |
| 2027-01-03 | it.1 | Udinese Calcio v Atalanta BC | 26% / 22% / 52% | Atalanta BC 52% (37%–69%) | Atalanta BC by 1 | 1–1 | Gianluca Scamacca 28% |
| 2027-01-05 | en.1 | Arsenal v Brentford | 60% / 22% / 18% | Arsenal 60% (46%–74%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 39% |
| 2027-01-05 | en.1 | Brighton & v Bournemouth | 50% / 23% / 27% | Brighton & 50% (36%–64%) | Draw | 1–1 | Ibrahim Osman 27% |
| 2027-01-05 | en.1 | Everton v Villa | 30% / 25% / 45% | Villa 45% (32%–62%) | Draw | 1–1 | Nicolas Jackson 29% |
| 2027-01-05 | en.1 | Nottingham Forest v Hull City | 55% / 23% / 22% | Nottingham Forest 55% (41%–70%) | Nottingham Forest by 1 | 1–0 | – |
| 2027-01-05 | en.1 | Sunderland v Liverpool | 23% / 23% / 54% | Liverpool 54% (40%–70%) | Liverpool by 1 | 0–1 | Dominik Szoboszlai 23% |
| 2027-01-06 | en.1 | Crystal Palace v Chelsea | 33% / 22% / 45% | Chelsea 45% (31%–63%) | Draw | 1–1 | Jean-Philippe Mateta 22% |
| 2027-01-06 | en.1 | Fulham v Tottenham Hotspur | 37% / 26% / 38% | Tottenham Hotspur 38% (25%–54%) | Draw | 1–1 | – |
| 2027-01-06 | en.1 | Ipswich Town v Coventry City | 42% / 21% / 36% | Ipswich Town 42% (27%–59%) | Draw | 1–1 | – |
| 2027-01-06 | en.1 | Leeds United v Man City | 33% / 24% / 43% | Man City 43% (29%–59%) | Draw | 1–1 | Erling Haaland 35% |
| 2027-01-06 | it.1 | Milan v ACF Fiorentina | 59% / 20% / 21% | Milan 59% (44%–74%) | Milan by 1 | 2–1 | Alphadjo Cisse 34% |
| 2027-01-06 | it.1 | Atalanta BC v Como | 32% / 23% / 45% | Como 45% (30%–61%) | Draw | 1–1 | Tasos Douvikas 31% |
| 2027-01-06 | it.1 | Frosinone Calcio v Bologna | 36% / 20% / 44% | Bologna 44% (25%–65%) | Draw | 1–2 | – |
| 2027-01-06 | it.1 | Genoa CFC v Monza | 44% / 24% / 32% | Genoa CFC 44% (28%–61%) | Draw | 1–1 | – |
| 2027-01-06 | it.1 | Juventus v Torino | 68% / 18% / 14% | Juventus 68% (53%–82%) ★ | Juventus by 3+ | 2–0 | Randal Kolo Muani 34% |
| 2027-01-06 | it.1 | SS Lazio v Inter | 28% / 21% / 51% | Inter 51% (35%–69%) | Inter by 1 | 1–1 | Lautaro Martínez 25% |
| 2027-01-06 | it.1 | Napoli v Cagliari Calcio | 62% / 21% / 17% | Napoli 62% (48%–77%) ★ | Napoli by 1 | 1–0 | Rasmus Højlund 31% |
| 2027-01-06 | it.1 | US Lecce v Parma Calcio | 38% / 28% / 34% | US Lecce 38% (25%–53%) | Draw | 1–0 | – |
| 2027-01-06 | it.1 | US Sassuolo v Udinese Calcio | 43% / 22% / 35% | US Sassuolo 43% (27%–60%) | Draw | 1–1 | – |
| 2027-01-06 | it.1 | Venezia v Roma | 14% / 18% / 68% | Roma 68% (51%–84%) ★ | Roma by 3+ | 0–2 | Donyell Malen 42% |
| 2027-01-07 | en.1 | Man Utd v Newcastle United | 42% / 22% / 36% | Man Utd 42% (27%–58%) | Draw | 1–1 | Bruno Fernandes 34% |
| 2027-01-08 | nl.1 | Twente '65 v Fortuna Sittard | 70% / 17% / 13% | Twente '65 70% (56%–84%) ★ | Twente '65 by 3+ | 2–0 | Wout Weghorst 34% |
| 2027-01-09 | de.1 | Köln v Freiburg | 35% / 22% / 43% | Freiburg 43% (28%–60%) | Draw | 1–1 | Vincenzo Grifo 30% |
| 2027-01-09 | de.1 | Dortmund v FSV Mainz | 62% / 19% / 18% | Dortmund 62% (47%–77%) ★ | Dortmund by 1 | 1–0 | Serhou Guirassy 45% |
| 2027-01-09 | de.1 | Borussia Mönchengladbach v Bayern | 13% / 13% / 75% | Bayern 75% (59%–89%) ★ | Bayern by 3+ | 1–3 | Harry Kane 52% |
| 2027-01-09 | de.1 | Eintracht Frankfurt v Schalke | 58% / 19% / 23% | Eintracht Frankfurt 58% (38%–77%) | Eintracht Frankfurt by 1 | 2–1 | – |
| 2027-01-09 | de.1 | Hamburger v Bayer Leverkusen | 19% / 20% / 61% | Bayer Leverkusen 61% (45%–78%) ★ | Bayer Leverkusen by 1 | 0–1 | Patrik Schick 33% |
| 2027-01-09 | de.1 | Paderborn v Leipzig | 28% / 20% / 52% | Leipzig 52% (32%–74%) | Leipzig by 1 | 1–2 | Antonio Nusa 26% |
| 2027-01-09 | de.1 | Werder Bremen v Union Berlin | 56% / 21% / 23% | Werder Bremen 56% (40%–72%) | Werder Bremen by 1 | 1–0 | – |
| 2027-01-09 | de.1 | Hoffenheim v Elversberg | 53% / 18% / 29% | Hoffenheim 53% (32%–74%) | Hoffenheim by 3+ | 2–1 | Fisnik Asllani 40% |
| 2027-01-09 | de.1 | Stuttgart v Augsburg | 56% / 19% / 25% | Stuttgart 56% (39%–72%) | Stuttgart by 1 | 2–1 | Ermedin Demirović 31% |
| 2027-01-09 | nl.1 | AZ v Heerenveen | 54% / 21% / 25% | AZ 54% (39%–70%) | AZ by 1 | 1–1 | Mexx Meerdink 34% |
| 2027-01-09 | nl.1 | PEC Zwolle v Utrecht | 33% / 23% / 44% | Utrecht 44% (30%–62%) | Draw | 1–1 | – |
| 2027-01-09 | nl.1 | Sparta Rotterdam v SBV Excelsior | 44% / 22% / 34% | Sparta Rotterdam 44% (28%–61%) | Draw | 1–1 | – |
| 2027-01-09 | nl.1 | Willem II v Ajax | 12% / 15% / 72% | Ajax 72% (56%–87%) ★ | Ajax by 3+ | 0–2 | Tolu Arokodare 30% |
| 2027-01-10 | es.1 | Athletic Club v Villarreal | 44% / 22% / 34% | Athletic Club 44% (29%–60%) | Draw | 1–1 | Georges Mikautadze 19% |
| 2027-01-10 | es.1 | CA Osasuna v Barça | 11% / 13% / 75% | Barça 75% (61%–89%) ★ | Barça by 3+ | 1–2 | Anthony Gordon 50% |
| 2027-01-10 | es.1 | Atlético v Real Racing | 79% / 12% / 9% | Atlético 79% (63%–91%) ★ | Atlético by 3+ | 2–0 | Julián Alvarez 59% |
| 2027-01-10 | es.1 | Deportivo Alavés v Real Sociedad | 47% / 22% / 31% | Deportivo Alavés 47% (31%–63%) | Draw | 1–1 | Orri Óskarsson 19% |
| 2027-01-10 | es.1 | Elche v Getafe | 49% / 26% / 25% | Elche 49% (35%–64%) | Draw | 1–0 | Iván Azón 9% |
| 2027-01-10 | es.1 | Deportivo La v Rayo Vallecano | 42% / 26% / 32% | Deportivo La 42% (26%–60%) | Draw | 1–0 | – |
| 2027-01-10 | es.1 | Espanyol de v Betis | 36% / 25% / 40% | Betis 40% (26%–55%) | Draw | 1–1 | Abde Ezzalzouli 19% |
| 2027-01-10 | es.1 | Real Madrid v Levante | 87% / 8% / 5% | Real Madrid 87% (76%–95%) ★ | Real Madrid by 3+ | 3–0 | Kylian Mbappé 76% |
| 2027-01-10 | es.1 | Sevilla v Celta de | 46% / 24% / 30% | Sevilla 46% (32%–61%) | Draw | 1–1 | Pablo Durán 16% |
| 2027-01-10 | es.1 | Valencia v Málaga | 60% / 21% / 19% | Valencia 60% (42%–78%) | Valencia by 1 | 1–0 | – |
| 2027-01-10 | it.1 | Monza v Frosinone Calcio | 37% / 19% / 44% | Frosinone Calcio 44% (25%–68%) | Draw | 1–2 | – |
| 2027-01-10 | it.1 | ACF Fiorentina v US Lecce | 56% / 22% / 21% | ACF Fiorentina 56% (41%–72%) | ACF Fiorentina by 1 | 1–0 | – |
| 2027-01-10 | it.1 | Roma v Milan | 51% / 22% / 27% | Roma 51% (36%–67%) | Roma by 1 | 1–1 | Donyell Malen 36% |
| 2027-01-10 | it.1 | Bologna v Genoa CFC | 54% / 24% / 23% | Bologna 54% (39%–69%) | Bologna by 1 | 1–0 | – |
| 2027-01-10 | it.1 | Cagliari Calcio v US Sassuolo | 41% / 23% / 36% | Cagliari Calcio 41% (25%–57%) | Draw | 1–1 | – |
| 2027-01-10 | it.1 | Como v SS Lazio | 52% / 23% / 26% | Como 52% (37%–67%) | Como by 1 | 1–0 | Tasos Douvikas 32% |
| 2027-01-10 | it.1 | Inter v Juventus | 49% / 22% / 29% | Inter 49% (34%–65%) | Inter by 1 | 1–1 | Lautaro Martínez 24% |
| 2027-01-10 | it.1 | Parma Calcio v Venezia | 39% / 27% / 35% | Parma Calcio 39% (24%–54%) | Draw | 1–0 | – |
| 2027-01-10 | it.1 | Torino v Atalanta BC | 28% / 22% / 50% | Atalanta BC 50% (35%–67%) | Atalanta BC by 1 | 1–1 | Gianluca Scamacca 27% |
| 2027-01-10 | it.1 | Udinese Calcio v Napoli | 24% / 23% / 53% | Napoli 53% (39%–70%) | Napoli by 1 | 0–1 | Rasmus Højlund 29% |
| 2027-01-10 | nl.1 | ADO Den v Telstar | 42% / 23% / 36% | ADO Den 42% (25%–61%) | Draw | 1–1 | – |
| 2027-01-10 | nl.1 | Groningen v Go Ahead | 49% / 21% / 31% | Groningen 49% (32%–65%) | Draw | 1–1 | – |
| 2027-01-10 | nl.1 | Feyenoord v PSV | 32% / 20% / 48% | PSV 48% (32%–66%) | Draw | 1–2 | Ivan Perišić 21% |
| 2027-01-10 | nl.1 | NEC v Cambuur-Leeuwarden | 61% / 17% / 22% | NEC 61% (41%–78%) | NEC by 3+ | 2–1 | Bryan Linssen 49% |
| 2027-01-10 | pt.1 | Académico de v Casa Pia | 53% / 23% / 24% | Académico de 53% (35%–72%) | Académico de by 1 | 1–0 | – |
| 2027-01-10 | pt.1 | Nacional v Gil Vicente | 33% / 28% / 40% | Gil Vicente 40% (27%–56%) | Draw | 0–1 | – |
| 2027-01-10 | pt.1 | Estrela da v GD Estoril | 38% / 23% / 39% | GD Estoril 39% (24%–57%) | Draw | 1–1 | – |
| 2027-01-10 | pt.1 | Alverca v CS Marítimo | 50% / 23% / 27% | Alverca 50% (30%–70%) | Draw | 1–0 | – |
| 2027-01-10 | pt.1 | Arouca v Sport Lisboa | 13% / 16% / 71% | Sport Lisboa 71% (55%–85%) ★ | Sport Lisboa by 3+ | 0–2 | Jhon Durán 32% |
| 2027-01-10 | pt.1 | Famalicão v Vitória Guimarães | 44% / 26% / 30% | Famalicão 44% (29%–59%) | Draw | 1–0 | – |
| 2027-01-10 | pt.1 | Rio Ave v Moreirense | 37% / 25% / 38% | Moreirense 38% (24%–55%) | Draw | 1–1 | – |
| 2027-01-10 | pt.1 | Sporting Clube v Porto | 28% / 26% / 46% | Porto 46% (33%–62%) | Draw | 0–1 | Samu 22% |
| 2027-01-10 | pt.1 | Sporting v Santa Clara | 68% / 20% / 12% | Sporting 68% (54%–81%) ★ | Sporting by 1 | 1–0 | Luis Suárez 40% |



★ = high-probability pick (≥60% and the low end of its range ≥45%).

## League offsets (shared by every club from the country in cross-border games)

| Country | Offset | ± |
|---|---|---|
| ENG | +0.49 | 0.03 |
| ESP | +0.34 | 0.03 |
| GER | +0.31 | 0.03 |
| ITA | +0.29 | 0.04 |
| FRA | +0.29 | 0.04 |
| DEN | +0.14 | 0.05 |
| POR | +0.09 | 0.04 |
| BEL | +0.08 | 0.04 |
| NOR | +0.05 | 0.05 |
| NED | +0.01 | 0.04 |
| TUR | -0.01 | 0.04 |
| CRO | -0.01 | 0.06 |

## Strongest clubs (expected goal difference per game vs a zero-rated side)

| Club | Strength | ± |
|---|---|---|
| FC Barcelona | +3.85 | 0.12 |
| Real Madrid CF | +3.22 | 0.13 |
| Paris Saint-Germain FC | +3.05 | 0.13 |
| FC Bayern München | +3.04 | 0.13 |
| Manchester City FC | +2.84 | 0.13 |
| FC Internazionale Milano | +2.72 | 0.13 |
| Arsenal FC | +2.60 | 0.14 |
| Liverpool FC | +2.47 | 0.13 |
| Sport Lisboa e Benfica | +2.25 | 0.14 |
| Aston Villa FC | +2.23 | 0.13 |
| Brighton & Hove Albion FC | +2.22 | 0.13 |
| AS Roma | +2.20 | 0.13 |
| AFC Bournemouth | +2.05 | 0.13 |
| Club Atlético de Madrid | +2.05 | 0.13 |
| Brentford FC | +2.02 | 0.14 |
| Chelsea FC | +2.00 | 0.14 |
| Bayer 04 Leverkusen | +1.99 | 0.13 |
| Juventus FC | +1.96 | 0.14 |
| Como 1907 | +1.95 | 0.13 |
| Manchester United FC | +1.94 | 0.13 |
