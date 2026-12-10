# Model report

Generated 2026-12-10. Ratings include results up to 2026-12-09. Parameter set v4 (tuned 2026-12-10).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 38 files, 1874 league results this season, UEFA player stats 2026-27: 2052 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 471 matches: model log loss 0.992, market 0.977 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 639; log loss 0.994 (1.099 = guessing); most-likely outcome right 53%
- High-probability picks: 170, won 71% (they average 71% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.995 over 638 games

Champions League only:

- Scored predictions: 63; log loss 0.997 (1.099 = guessing); most-likely outcome right 59%
- High-probability picks: 23, won 65% (they average 73% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.981 over 63 games

Europa League only:

- Scored predictions: 51; log loss 1.045 (1.099 = guessing); most-likely outcome right 55%
- High-probability picks: 18, won 50% (they average 70% predicted)
- Latest refreshed call (last update before kick-off): log loss 1.046 over 51 games

Conference League only:

- Scored predictions: 54; log loss 0.991 (1.099 = guessing); most-likely outcome right 56%
- High-probability picks: 20, won 65% (they average 75% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.993 over 54 games

| Predicted band | Mean predicted | Happened | n |
|---|---|---|---|
| 0–20% | 15% | 16% | 401 |
| 20–40% | 27% | 28% | 937 |
| 40–60% | 49% | 47% | 388 |
| 60–80% | 68% | 67% | 162 |
| 80–100% | 86% | 76% | 29 |

## Walk-forward backtest (all history)

all 15105 matches log loss 0.991, accuracy 52%; Champions League 507 matches log loss 0.893, accuracy 60%

## Learning

- Last tuning check 2026-12-10: tuned — calibration slip: last 200 predictions log loss 1.060 vs expected 0.983 (z=2.16)
- Settings: drift 0.00005/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-09 Southampton v Burnley (en.2): Drawn 1-1; the model gave the draw 22% and leaned Southampton (52%). Ratings moved: Southampton attack +0.001, defence +0.000; Burnley attack -0.000, defence -0.001.
- 2026-12-09 Preston North v Portsmouth (en.2): Close call: the pick Preston North had only 44%; 0-1 was priced at 31%. Ratings moved: Preston North attack -0.014, defence +0.000; Portsmouth attack -0.000, defence +0.013.
- 2026-12-09 Lincoln City v Stoke City (en.2): Close call: the pick Stoke City had only 43%; 2-0 was priced at 32%. Ratings moved: Lincoln City attack +0.020, defence +0.026; Stoke City attack -0.014, defence -0.006.
- 2026-12-09 Stuttgart v Lille (cl): Close call: the pick Stuttgart had only 52%; 0-1 was priced at 27%. Ratings moved: Stuttgart attack -0.016, defence +0.003; Lille attack -0.003, defence +0.021.
- 2026-12-09 Betis v Como (cl): Drawn 0-0; the model gave the draw 21% and leaned Betis (44%). Ratings moved: Betis attack -0.019, defence +0.018; Como attack -0.020, defence +0.023.
- 2026-12-09 PSV v Atlético (cl): Drawn 1-1; the model gave the draw 20% and leaned PSV (41%). Ratings moved: PSV attack -0.007, defence +0.011; Atlético attack -0.009, defence +0.009.
- 2026-12-09 Liverpool v Porto (cl): Upset: Liverpool were 62% to win (high-probability pick); Porto won 1-2, an outcome priced at 18%. Ratings moved: Liverpool attack -0.010, defence -0.011; Porto attack +0.009, defence +0.016.
- 2026-12-09 LASK v Fenerbahçe (cl): Drawn 2-2; the model gave the draw 20% and leaned Fenerbahçe (58%). Ratings moved: LASK attack +0.005, defence +0.001; Fenerbahçe attack -0.001, defence -0.004.
- 2026-12-09 Arsenal v Real Madrid (cl): Upset: Arsenal were 62% to win (high-probability pick); Real Madrid won 2-4, an outcome priced at 19%. Ratings moved: Arsenal attack +0.000, defence -0.040; Real Madrid attack +0.023, defence -0.000.
- 2026-12-08 West Ham v Middlesbrough (en.2): Close call: the pick West Ham had only 51%; 0-2 was priced at 27%. Ratings moved: West Ham attack -0.011, defence -0.005; Middlesbrough attack +0.005, defence +0.012.
- 2026-12-08 West Bromwich v Cardiff City (en.2): Drawn 1-1; the model gave the draw 21% and leaned West Bromwich (59%). Ratings moved: West Bromwich attack -0.005, defence +0.001; Cardiff City attack -0.001, defence +0.006.
- 2026-12-08 Swansea City v Bolton Wanderers (en.2): Upset: Swansea City were 61% to win; Bolton Wanderers won 1-2, an outcome priced at 20%. Ratings moved: Swansea City attack -0.010, defence -0.006; Bolton Wanderers attack +0.018, defence +0.018.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-10 | el | Milan v Sunderland | 52% / 24% / 24% | Milan 52% (38%–67%) | Milan by 1 | 1–0 | Alphadjo Cisse 24% |
| 2026-12-10 | el | Bournemouth v Viktoria Plzeň | 69% / 19% / 12% | Bournemouth 69% (52%–84%) ★ | Bournemouth by 1 | 1–0 | Álvaro Rodríguez 31% |
| 2026-12-10 | el | Ararat-Armenia v NEC | 19% / 19% / 62% | NEC 62% (42%–83%) | NEC by 1 | 0–1 | Bryan Linssen 42% |
| 2026-12-10 | el | AZ v Sturm Graz | 60% / 21% / 20% | AZ 60% (44%–75%) | AZ by 1 | 1–0 | Mexx Meerdink 33% |
| 2026-12-10 | el | Bayer Leverkusen v Beşiktaş | 68% / 18% / 15% | Bayer Leverkusen 68% (53%–82%) ★ | Bayer Leverkusen by 3+ | 2–0 | Patrik Schick 36% |
| 2026-12-10 | el | Celje v Olympiakos SFP | 20% / 22% / 57% | Olympiakos SFP 57% (40%–76%) | Olympiakos SFP by 1 | 0–1 | Svit Sešlar 22% |
| 2026-12-10 | el | Red Bull v Sparta Praha | 57% / 19% / 24% | Red Bull 57% (37%–76%) | Red Bull by 1 | 2–1 | Bartosz Mazurek 25% |
| 2026-12-10 | el | H. Beer-Sheva v Juventus | 12% / 20% / 68% | Juventus 68% (49%–86%) ★ | Juventus by 1 | 0–1 | Nick Woltemade 30% |
| 2026-12-10 | el | Jagiellonia v Crystal Palace | 27% / 24% / 48% | Crystal Palace 48% (31%–69%) | Draw | 0–1 | Jean-Philippe Mateta 23% |
| 2026-12-10 | el | Lech Poznań v Ferencváros | 38% / 21% / 41% | Ferencváros 41% (22%–64%) | Draw | 1–1 | Kristoffer Zachariassen 35% |
| 2026-12-10 | el | Levski Sofia v Lillestrøm | 44% / 32% / 24% | Levski Sofia 44% (25%–68%) | Draw | 1–0 | Reinaldo 25% |
| 2026-12-10 | el | Olympique de v Celta de | 51% / 22% / 28% | Olympique de 51% (36%–66%) | Olympique de by 1 | 1–1 | Amine Gouiri 28% |
| 2026-12-10 | el | Olympique Lyonnais v Royale Union | 39% / 26% / 36% | Olympique Lyonnais 39% (25%–53%) | Draw | 1–1 | Guilherme Smith 17% |
| 2026-12-10 | el | Omonia v Celtic | 41% / 23% / 36% | Omonia 41% (24%–61%) | Draw | 1–1 | Camilo Durán 28% |
| 2026-12-10 | el | RSC Anderlecht v Hoffenheim | 47% / 23% / 31% | RSC Anderlecht 47% (32%–63%) | Draw | 1–1 | Mihajlo Cvetković 28% |
| 2026-12-10 | el | Sport Lisboa v OFI Heraklion | 87% / 8% / 4% | Sport Lisboa 87% (77%–95%) ★ | Sport Lisboa by 3+ | 3–0 | Jhon Durán 43% |
| 2026-12-10 | el | Stade Rennais v Dinamo Zagreb | 64% / 17% / 19% | Stade Rennais 64% (44%–82%) | Stade Rennais by 3+ | 2–1 | Dion Beljo 39% |
| 2026-12-10 | ecl | Aarhus v Twente '65 | 34% / 24% / 42% | Twente '65 42% (24%–65%) | Draw | 1–1 | Wout Weghorst 28% |
| 2026-12-10 | ecl | Brann v Sporting Clube | 34% / 25% / 41% | Sporting Clube 41% (25%–61%) | Draw | 1–1 | Niklas Castro 30% |
| 2026-12-10 | ecl | Brighton & v Monaco | 66% / 19% / 16% | Brighton & 66% (51%–80%) ★ | Brighton & by 1 | 1–0 | Georginio Rutter 26% |
| 2026-12-10 | ecl | Copenhagen v Lugano | 64% / 18% / 18% | Copenhagen 64% (42%–84%) | Copenhagen by 3+ | 2–0 | Mohamed Elyounoussi 32% |
| 2026-12-10 | ecl | Egnatia v Kauno Žalgiris | 68% / 18% / 14% | Egnatia 68% (46%–88%) ★ | Egnatia by 3+ | 1–0 | Ildi Gruda 40% |
| 2026-12-10 | ecl | Getafe v Inter Escaldes | 75% / 16% / 10% | Getafe 75% (57%–90%) ★ | Getafe by 3+ | 2–0 | Borja Mayoral 35% |
| 2026-12-10 | ecl | Hajduk Split v Nordsjælland | 23% / 23% / 54% | Nordsjælland 54% (31%–79%) | Nordsjælland by 1 | 0–1 | Ibrahim Adel 27% |
| 2026-12-10 | ecl | Heart of v Borac | 67% / 18% / 16% | Heart of 67% (47%–85%) ★ | Heart of by 3+ | 2–0 | Sabah Kerjota 24% |
| 2026-12-10 | ecl | Iberia Tbilisi v Crvena Zvezda | 14% / 19% / 67% | Crvena Zvezda 67% (46%–87%) ★ | Crvena Zvezda by 1 | 0–1 | Vasilije Kostov 23% |
| 2026-12-10 | ecl | Kairat Almaty v Univ. Craiova | 37% / 28% / 36% | Kairat Almaty 37% (19%–57%) | Draw | 1–0 | Marc Gual 31% |
| 2026-12-10 | ecl | KuPS Kuopio v CSKA Sofia | 35% / 29% / 36% | CSKA Sofia 36% (20%–57%) | Draw | 0–1 | Leandro Godoy 26% |
| 2026-12-10 | ecl | L. Red v Midtjylland | 11% / 17% / 73% | Midtjylland 73% (54%–90%) ★ | Midtjylland by 3+ | 0–2 | Mileta Rajovic 25% |
| 2026-12-10 | ecl | Mjällby v Pafos | 39% / 27% / 34% | Mjällby 39% (20%–61%) | Draw | 1–0 | Jacob Bergström 26% |
| 2026-12-10 | ecl | Riga v Atalanta BC | 13% / 17% / 70% | Atalanta BC 70% (50%–89%) ★ | Atalanta BC by 3+ | 0–2 | Giacomo Raspadori 27% |
| 2026-12-10 | ecl | Freiburg v Panathinaikos | 56% / 22% / 22% | Freiburg 56% (41%–71%) | Freiburg by 1 | 1–0 | Vincenzo Grifo 31% |
| 2026-12-10 | ecl | Sint-Truidense VV v Ajax | 38% / 22% / 41% | Ajax 41% (25%–58%) | Draw | 1–1 | Tolu Arokodare 24% |
| 2026-12-10 | ecl | Thun v KAA Gent | 34% / 25% / 42% | KAA Gent 42% (24%–64%) | Draw | 1–1 | Brighton Labeau 23% |
| 2026-12-10 | ecl | Trabzonspor v Jablonec | 51% / 24% / 26% | Trabzonspor 51% (31%–70%) | Draw | 1–0 | Mohamed Salah 34% |
| 2026-12-17 | ecl | Ajax v Getafe | 60% / 22% / 18% | Ajax 60% (46%–74%) | Ajax by 1 | 1–0 | Tolu Arokodare 24% |
| 2026-12-17 | ecl | Monaco v L. Red | 95% / 4% / 1% | Monaco 95% (87%–99%) ★ | Monaco by 3+ | 4–0 | Folarin Balogun 56% |
| 2026-12-17 | ecl | Atalanta BC v Mjällby | 79% / 13% / 7% | Atalanta BC 79% (62%–93%) ★ | Atalanta BC by 3+ | 2–0 | Giacomo Raspadori 30% |
| 2026-12-17 | ecl | Borac v Riga | 50% / 24% / 27% | Borac 50% (28%–73%) | Draw | 1–0 | Matej Deket 30% |
| 2026-12-17 | ecl | CSKA Sofia v Thun | 43% / 23% / 34% | CSKA Sofia 43% (21%–67%) | Draw | 1–1 | Leandro Godoy 36% |
| 2026-12-17 | ecl | Twente '65 v Kairat Almaty | 74% / 17% / 9% | Twente '65 74% (58%–88%) ★ | Twente '65 by 3+ | 1–0 | Wout Weghorst 37% |
| 2026-12-17 | ecl | Crvena Zvezda v Trabzonspor | 44% / 23% / 33% | Crvena Zvezda 44% (27%–63%) | Draw | 1–1 | Mohamed Salah 30% |
| 2026-12-17 | ecl | Inter Escaldes v Aarhus | 26% / 20% / 55% | Aarhus 55% (31%–82%) | Aarhus by 1 | 1–2 | Faysal Chouaib 27% |
| 2026-12-17 | ecl | Jablonec v Iberia Tbilisi | 82% / 13% / 5% | Jablonec 82% (64%–95%) ★ | Jablonec by 3+ | 2–0 | Antonín Růsek 34% |
| 2026-12-17 | ecl | KAA Gent v Brann | 47% / 25% / 29% | KAA Gent 47% (30%–64%) | Draw | 1–0 | Niklas Castro 27% |
| 2026-12-17 | ecl | Kauno Žalgiris v Freiburg | 8% / 14% / 78% | Freiburg 78% (61%–93%) ★ | Freiburg by 3+ | 0–2 | Vincenzo Grifo 40% |
| 2026-12-17 | ecl | Lugano v Sint-Truidense VV | 43% / 21% / 37% | Lugano 43% (23%–64%) | Draw | 1–1 | Albian Ajeti 28% |
| 2026-12-17 | ecl | Midtjylland v Hajduk Split | 66% / 20% / 15% | Midtjylland 66% (44%–86%) | Midtjylland by 1 | 1–0 | Mileta Rajovic 22% |
| 2026-12-17 | ecl | Nordsjælland v KuPS Kuopio | 84% / 11% / 5% | Nordsjælland 84% (68%–96%) ★ | Nordsjælland by 3+ | 2–0 | Ibrahim Adel 41% |
| 2026-12-17 | ecl | Pafos v Heart of | 45% / 23% / 33% | Pafos 45% (26%–65%) | Draw | 1–1 | Lelê 20% |
| 2026-12-17 | ecl | Panathinaikos v Brighton & | 24% / 24% / 53% | Brighton & 53% (38%–70%) | Brighton & by 1 | 0–1 | Georginio Rutter 20% |
| 2026-12-17 | ecl | Sporting Clube v Egnatia | 77% / 14% / 9% | Sporting Clube 77% (60%–91%) ★ | Sporting Clube by 3+ | 2–0 | Pau Víctor 33% |
| 2026-12-17 | ecl | Univ. Craiova v Copenhagen | 30% / 23% / 47% | Copenhagen 47% (27%–71%) | Draw | 1–1 | Assad Al Hamlawi 26% |
| 2026-12-10 | en.3 | Leicester City v Sheffield Wednesday | 58% / 21% / 21% | Leicester City 58% (43%–73%) | Leicester City by 1 | 1–0 | – |
| 2026-12-11 | en.2 | Bolton Wanderers v Wrexham | 37% / 22% / 40% | Wrexham 40% (24%–60%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Köln v Leipzig | 28% / 20% / 52% | Leipzig 52% (36%–69%) | Leipzig by 1 | 1–2 | Antonio Nusa 26% |
| 2026-12-12 | de.1 | FSV Mainz v Freiburg | 41% / 23% / 37% | FSV Mainz 41% (26%–56%) | Draw | 1–1 | Vincenzo Grifo 26% |
| 2026-12-12 | de.1 | Dortmund v Augsburg | 66% / 18% / 16% | Dortmund 66% (52%–80%) ★ | Dortmund by 3+ | 2–0 | Serhou Guirassy 48% |
| 2026-12-12 | de.1 | Borussia Mönchengladbach v Eintracht Frankfurt | 40% / 20% / 39% | Borussia Mönchengladbach 40% (24%–57%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Hamburger v Schalke | 49% / 24% / 27% | Hamburger 49% (30%–68%) | Draw | 1–0 | – |
| 2026-12-12 | de.1 | Paderborn v Elversberg | 47% / 20% / 33% | Paderborn 47% (24%–70%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Werder Bremen v Bayer Leverkusen | 25% / 21% / 54% | Bayer Leverkusen 54% (39%–71%) | Bayer Leverkusen by 1 | 1–1 | Patrik Schick 34% |
| 2026-12-12 | de.1 | Hoffenheim v Bayern | 16% / 14% / 70% | Bayern 70% (54%–85%) ★ | Bayern by 3+ | 1–3 | Harry Kane 50% |
| 2026-12-12 | de.1 | Stuttgart v Union Berlin | 68% / 17% / 15% | Stuttgart 68% (53%–82%) ★ | Stuttgart by 3+ | 2–0 | Ermedin Demirović 33% |
| 2026-12-12 | en.1 | Arsenal v Bournemouth | 57% / 24% / 20% | Arsenal 57% (43%–70%) | Arsenal by 1 | 1–0 | Viktor Gyökeres 36% |
| 2026-12-12 | en.1 | Brighton & v Everton | 54% / 24% / 22% | Brighton & 54% (40%–68%) | Brighton & by 1 | 1–0 | Georginio Rutter 23% |
| 2026-12-12 | en.1 | Coventry City v Villa | 30% / 22% / 48% | Villa 48% (34%–65%) | Draw | 1–1 | Nicolas Jackson 35% |
| 2026-12-12 | en.1 | Crystal Palace v Man Utd | 35% / 22% / 43% | Man Utd 43% (29%–59%) | Draw | 1–1 | Bruno Fernandes 33% |
| 2026-12-12 | en.1 | Fulham v Brentford | 36% / 25% / 40% | Brentford 40% (26%–56%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Hull City v Tottenham Hotspur | 30% / 24% / 47% | Tottenham Hotspur 47% (33%–63%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Ipswich Town v Newcastle United | 31% / 22% / 48% | Newcastle United 48% (32%–65%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Liverpool v Leeds United | 50% / 23% / 27% | Liverpool 50% (35%–65%) | Liverpool by 1 | 1–1 | Dominik Szoboszlai 23% |
| 2026-12-12 | en.1 | Man City v Chelsea | 62% / 19% / 20% | Man City 62% (46%–76%) ★ | Man City by 1 | 2–1 | Erling Haaland 47% |
| 2026-12-12 | en.1 | Sunderland v Nottingham Forest | 30% / 28% / 42% | Nottingham Forest 42% (29%–57%) | Draw | 0–1 | Timur Tutierov 13% |
| 2026-12-12 | en.2 | Blackburn Rovers v Derby County | 46% / 25% / 30% | Blackburn Rovers 46% (32%–60%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Cardiff City v Southampton | 28% / 20% / 52% | Southampton 52% (36%–71%) | Southampton by 1 | 1–2 | – |
| 2026-12-12 | en.2 | Charlton Athletic v Swansea City | 32% / 25% / 43% | Swansea City 43% (29%–59%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Lincoln City v Norwich City | 27% / 22% / 51% | Norwich City 51% (33%–70%) | Norwich City by 1 | 1–1 | – |
| 2026-12-12 | en.2 | Portsmouth v Birmingham City | 38% / 25% / 37% | Portsmouth 38% (24%–52%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Preston North v Middlesbrough | 25% / 23% / 52% | Middlesbrough 52% (38%–68%) | Middlesbrough by 1 | 0–1 | – |
| 2026-12-12 | en.2 | Queens Park v Watford | 58% / 21% / 21% | Queens Park 58% (43%–73%) | Queens Park by 1 | 1–0 | – |
| 2026-12-12 | en.2 | Sheffield United v Burnley | 48% / 23% / 29% | Sheffield United 48% (33%–63%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Stoke City v West Bromwich | 34% / 27% / 39% | West Bromwich 39% (27%–55%) | Draw | 0–1 | – |
| 2026-12-12 | en.2 | West Ham v Bristol City | 67% / 18% / 15% | West Ham 67% (52%–81%) ★ | West Ham by 3+ | 2–0 | – |
| 2026-12-12 | en.2 | Wolverhampton Wanderers v Millwall | 52% / 24% / 24% | Wolverhampton Wanderers 52% (37%–66%) | Wolverhampton Wanderers by 1 | 1–0 | – |
| 2026-12-12 | fr.1 | AJ Auxerre v Toulouse | 33% / 24% / 42% | Toulouse 42% (28%–60%) | Draw | 1–1 | – |
| 2026-12-12 | fr.1 | Angers SCO v Strasbourg Alsace | 26% / 23% / 52% | Strasbourg Alsace 52% (36%–69%) | Strasbourg Alsace by 1 | 0–1 | – |
| 2026-12-12 | fr.1 | Lorient v Lille | 34% / 27% / 39% | Lille 39% (26%–54%) | Draw | 0–1 | Ayase Ueda 21% |
| 2026-12-12 | fr.1 | Le Havre v Le Mans | 34% / 23% / 43% | Le Mans 43% (26%–63%) | Draw | 1–1 | – |
| 2026-12-12 | fr.1 | OGC Nice v Lens | 32% / 23% / 45% | Lens 45% (30%–62%) | Draw | 1–1 | Florian Thauvin 26% |
| 2026-12-12 | fr.1 | PSG v Paris | 74% / 15% / 11% | PSG 74% (59%–86%) ★ | PSG by 3+ | 2–0 | Ousmane Dembélé 40% |
| 2026-12-12 | fr.1 | Stade Brestois v ES Troyes | 54% / 21% / 25% | Stade Brestois 54% (34%–73%) | Stade Brestois by 1 | 1–1 | – |
| 2026-12-12 | fr.1 | Stade Rennais v Monaco | 38% / 21% / 41% | Monaco 41% (26%–59%) | Draw | 1–1 | Folarin Balogun 31% |
| 2026-12-12 | nl.1 | Utrecht v Fortuna Sittard | 54% / 21% / 25% | Utrecht 54% (38%–70%) | Utrecht by 1 | 1–1 | – |
| 2026-12-12 | nl.1 | PEC Zwolle v SBV Excelsior | 40% / 23% / 37% | PEC Zwolle 40% (25%–56%) | Draw | 1–1 | – |
| 2026-12-12 | nl.1 | Heerenveen v Go Ahead | 51% / 21% / 28% | Heerenveen 51% (35%–68%) | Heerenveen by 1 | 1–1 | – |
| 2026-12-13 | es.1 | Atlético v Valencia | 68% / 19% / 14% | Atlético 68% (54%–81%) ★ | Atlético by 1 | 1–0 | Julián Alvarez 45% |
| 2026-12-13 | es.1 | Elche v Sevilla | 43% / 23% / 34% | Elche 43% (28%–59%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Levante v Deportivo Alavés | 40% / 24% / 36% | Levante 40% (25%–56%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Málaga v Barça | 6% / 9% / 85% | Barça 85% (69%–96%) ★ | Barça by 3+ | 0–3 | Anthony Gordon 57% |
| 2026-12-13 | es.1 | Deportivo La v Athletic Club | 36% / 25% / 39% | Athletic Club 39% (23%–59%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Espanyol de v Celta de | 40% / 26% / 34% | Espanyol de 40% (27%–54%) | Draw | 1–1 | Pablo Durán 15% |
| 2026-12-13 | es.1 | Betis v Real Racing | 66% / 16% / 18% | Betis 66% (47%–83%) ★ | Betis by 3+ | 2–1 | Abde Ezzalzouli 34% |
| 2026-12-13 | es.1 | Real Madrid v CA Osasuna | 82% / 11% / 7% | Real Madrid 82% (70%–92%) ★ | Real Madrid by 3+ | 2–0 | Kylian Mbappé 70% |
| 2026-12-13 | es.1 | Real Sociedad v Getafe | 59% / 22% / 19% | Real Sociedad 59% (44%–74%) | Real Sociedad by 1 | 1–0 | Sergio Gómez 24% |
| 2026-12-13 | es.1 | Villarreal v Rayo Vallecano | 58% / 21% / 21% | Villarreal 58% (43%–73%) | Villarreal by 1 | 1–0 | Georges Mikautadze 24% |
| 2026-12-13 | fr.1 | Olympique Lyonnais v Olympique de | 47% / 22% / 31% | Olympique Lyonnais 47% (33%–62%) | Draw | 1–1 | Amine Gouiri 25% |
| 2026-12-13 | it.1 | Atalanta BC v Genoa CFC | 54% / 23% / 23% | Atalanta BC 54% (39%–69%) | Atalanta BC by 1 | 1–0 | Gianluca Scamacca 23% |
| 2026-12-13 | it.1 | Cagliari Calcio v Venezia | 44% / 25% / 31% | Cagliari Calcio 44% (28%–61%) | Draw | 1–0 | – |
| 2026-12-13 | it.1 | Como v Bologna | 58% / 22% / 20% | Como 58% (44%–73%) | Como by 1 | 1–0 | Tasos Douvikas 34% |
| 2026-12-13 | it.1 | Inter v Torino | 78% / 13% / 9% | Inter 78% (64%–89%) ★ | Inter by 3+ | 2–0 | Lautaro Martínez 35% |
| 2026-12-13 | it.1 | Juventus v Monza | 73% / 16% / 11% | Juventus 73% (58%–86%) ★ | Juventus by 3+ | 2–0 | Nick Woltemade 37% |
| 2026-12-13 | it.1 | Parma Calcio v ACF Fiorentina | 30% / 25% / 45% | ACF Fiorentina 45% (31%–62%) | Draw | 0–1 | – |
| 2026-12-13 | it.1 | SS Lazio v Roma | 29% / 23% / 48% | Roma 48% (33%–65%) | Draw | 1–1 | Donyell Malen 33% |
| 2026-12-13 | it.1 | Napoli v Milan | 42% / 24% / 34% | Napoli 42% (28%–57%) | Draw | 1–1 | Alphadjo Cisse 27% |
| 2026-12-13 | it.1 | Udinese Calcio v Frosinone Calcio | 38% / 20% / 42% | Frosinone Calcio 42% (24%–63%) | Draw | 1–1 | – |
| 2026-12-13 | it.1 | US Lecce v US Sassuolo | 36% / 25% / 39% | US Sassuolo 39% (25%–57%) | Draw | 1–1 | – |
| 2026-12-13 | nl.1 | Ajax v Cambuur-Leeuwarden | 73% / 14% / 14% | Ajax 73% (55%–88%) ★ | Ajax by 3+ | 2–1 | Tolu Arokodare 37% |
| 2026-12-13 | nl.1 | AZ v NEC | 54% / 19% / 27% | AZ 54% (39%–70%) | AZ by 1 | 2–1 | Mexx Meerdink 36% |
| 2026-12-13 | nl.1 | Groningen v Feyenoord | 29% / 20% / 51% | Feyenoord 51% (35%–68%) | Feyenoord by 1 | 1–2 | Anis Hadj Moussa 19% |
| 2026-12-13 | nl.1 | PSV v Telstar | 82% / 11% / 8% | PSV 82% (69%–92%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 31% |
| 2026-12-13 | nl.1 | Willem II v ADO Den | 34% / 22% / 44% | ADO Den 44% (26%–65%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Académico de v Arouca | 43% / 23% / 34% | Académico de 43% (25%–63%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Casa Pia v Nacional | 38% / 27% / 35% | Casa Pia 38% (25%–53%) | Draw | 1–0 | – |
| 2026-12-13 | pt.1 | CS Marítimo v Rio Ave | 50% / 23% / 27% | CS Marítimo 50% (31%–71%) | Draw | 1–0 | – |
| 2026-12-13 | pt.1 | Porto v Estrela da | 79% / 14% / 7% | Porto 79% (67%–90%) ★ | Porto by 3+ | 2–0 | Samu 35% |
| 2026-12-13 | pt.1 | GD Estoril v Santa Clara | 35% / 26% / 40% | Santa Clara 40% (26%–57%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Gil Vicente v Sporting | 19% / 23% / 59% | Sporting 59% (44%–74%) | Sporting by 1 | 0–1 | Luis Suárez 37% |
| 2026-12-13 | pt.1 | Moreirense v Famalicão | 30% / 27% / 43% | Famalicão 43% (29%–59%) | Draw | 0–1 | – |
| 2026-12-13 | pt.1 | Sport Lisboa v Sporting Clube | 60% / 21% / 19% | Sport Lisboa 60% (46%–74%) | Sport Lisboa by 1 | 1–0 | Jhon Durán 28% |
| 2026-12-13 | pt.1 | Vitória Guimarães v Alverca | 48% / 25% / 28% | Vitória Guimarães 48% (32%–63%) | Draw | 1–0 | – |
| 2026-12-18 | en.2 | West Bromwich v Sheffield United | 49% / 24% / 28% | West Bromwich 49% (34%–63%) | Draw | 1–0 | – |
| 2026-12-18 | nl.1 | Telstar v Willem II | 59% / 20% / 21% | Telstar 59% (41%–76%) | Telstar by 1 | 1–0 | – |
| 2026-12-19 | de.1 | Union Berlin v Hoffenheim | 31% / 21% / 47% | Hoffenheim 47% (32%–65%) | Draw | 1–1 | Adam Hložek 25% |
| 2026-12-19 | de.1 | FSV Mainz v Köln | 52% / 22% / 26% | FSV Mainz 52% (36%–68%) | FSV Mainz by 1 | 1–1 | – |
| 2026-12-19 | de.1 | Bayer Leverkusen v Eintracht Frankfurt | 68% / 16% / 16% | Bayer Leverkusen 68% (52%–82%) ★ | Bayer Leverkusen by 3+ | 2–1 | Patrik Schick 43% |
| 2026-12-19 | de.1 | Augsburg v Paderborn | 47% / 21% / 32% | Augsburg 47% (27%–67%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Bayern v Werder Bremen | 84% / 9% / 7% | Bayern 84% (72%–94%) ★ | Bayern by 3+ | 3–0 | Harry Kane 56% |
| 2026-12-19 | de.1 | Schalke v Borussia Mönchengladbach | 40% / 23% / 37% | Schalke 40% (22%–60%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Leipzig v Dortmund | 41% / 22% / 37% | Leipzig 41% (26%–57%) | Draw | 1–1 | Serhou Guirassy 36% |
| 2026-12-19 | de.1 | Freiburg v Stuttgart | 46% / 21% / 33% | Freiburg 46% (31%–61%) | Draw | 1–1 | Vincenzo Grifo 31% |
| 2026-12-19 | de.1 | Elversberg v Hamburger | 54% / 20% / 26% | Elversberg 54% (34%–75%) | Elversberg by 1 | 2–1 | – |
| 2026-12-19 | en.1 | Bournemouth v Coventry City | 63% / 19% / 19% | Bournemouth 63% (47%–78%) ★ | Bournemouth by 1 | 2–1 | Álvaro Rodríguez 37% |
| 2026-12-19 | en.1 | Arsenal v Man Utd | 67% / 19% / 14% | Arsenal 67% (53%–80%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 43% |
| 2026-12-19 | en.1 | Brentford v Newcastle United | 49% / 22% / 29% | Brentford 49% (33%–65%) | Draw | 1–1 | – |
| 2026-12-19 | en.1 | Brighton & v Ipswich Town | 66% / 18% / 16% | Brighton & 66% (51%–80%) ★ | Brighton & by 3+ | 2–0 | Georginio Rutter 32% |
| 2026-12-19 | en.1 | Chelsea v Villa | 40% / 23% / 37% | Chelsea 40% (26%–56%) | Draw | 1–1 | Nicolas Jackson 30% |
| 2026-12-19 | en.1 | Leeds United v Fulham | 49% / 25% / 26% | Leeds United 49% (35%–64%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Liverpool v Tottenham Hotspur | 56% / 21% / 23% | Liverpool 56% (41%–70%) | Liverpool by 1 | 1–0 | Dominik Szoboszlai 25% |
| 2026-12-19 | en.1 | Man City v Hull City | 76% / 14% / 10% | Man City 76% (63%–88%) ★ | Man City by 3+ | 2–0 | Erling Haaland 53% |
| 2026-12-19 | en.1 | Nottingham Forest v Everton | 45% / 26% / 28% | Nottingham Forest 45% (32%–60%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Sunderland v Crystal Palace | 40% / 26% / 34% | Sunderland 40% (27%–54%) | Draw | 1–0 | Jean-Philippe Mateta 18% |
| 2026-12-19 | en.2 | Birmingham City v West Ham | 35% / 23% / 42% | West Ham 42% (28%–59%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Bristol City v Cardiff City | 49% / 21% / 30% | Bristol City 49% (32%–66%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Burnley v Stoke City | 49% / 24% / 26% | Burnley 49% (35%–64%) | Draw | 1–0 | – |
| 2026-12-19 | en.2 | Derby County v Lincoln City | 53% / 22% / 25% | Derby County 53% (36%–70%) | Derby County by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Middlesbrough v Portsmouth | 62% / 21% / 18% | Middlesbrough 62% (47%–76%) ★ | Middlesbrough by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Millwall v Charlton Athletic | 57% / 23% / 20% | Millwall 57% (43%–72%) | Millwall by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Norwich City v Wolverhampton Wanderers | 40% / 24% / 36% | Norwich City 40% (26%–54%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Southampton v Blackburn Rovers | 62% / 20% / 18% | Southampton 62% (47%–77%) ★ | Southampton by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Swansea City v Preston North | 57% / 21% / 22% | Swansea City 57% (42%–72%) | Swansea City by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Watford v Bolton Wanderers | 42% / 22% / 36% | Watford 42% (24%–60%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Wrexham v Queens Park | 46% / 24% / 30% | Wrexham 46% (32%–61%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Utrecht v Heerenveen | 41% / 22% / 38% | Utrecht 41% (25%–57%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Fortuna Sittard v Sparta Rotterdam | 45% / 23% / 33% | Fortuna Sittard 45% (29%–61%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | SBV Excelsior v AZ | 24% / 20% / 56% | AZ 56% (40%–73%) | AZ by 1 | 1–2 | Mexx Meerdink 34% |
| 2026-12-20 | es.1 | Athletic Club v Betis | 45% / 24% / 32% | Athletic Club 45% (31%–60%) | Draw | 1–1 | Abde Ezzalzouli 18% |
| 2026-12-20 | es.1 | CA Osasuna v Villarreal | 33% / 22% / 44% | Villarreal 44% (30%–61%) | Draw | 1–1 | Georges Mikautadze 22% |
| 2026-12-20 | es.1 | Deportivo Alavés v Elche | 50% / 23% / 27% | Deportivo Alavés 50% (34%–66%) | Draw | 1–1 | – |
| 2026-12-20 | es.1 | Barça v Real Sociedad | 86% / 8% / 6% | Barça 86% (74%–94%) ★ | Barça by 3+ | 3–1 | Anthony Gordon 60% |
| 2026-12-20 | es.1 | Getafe v Levante | 37% / 27% / 36% | Getafe 37% (24%–51%) | Draw | 1–1 | Borja Mayoral 19% |
| 2026-12-20 | es.1 | Rayo Vallecano v Málaga | 60% / 21% / 19% | Rayo Vallecano 60% (42%–78%) | Rayo Vallecano by 1 | 1–0 | – |
| 2026-12-20 | es.1 | Celta de v Atlético | 27% / 24% / 49% | Atlético 49% (36%–64%) | Draw | 1–1 | Julián Alvarez 37% |
| 2026-12-20 | es.1 | Deportivo La v Real Madrid | 16% / 18% / 66% | Real Madrid 66% (48%–84%) ★ | Real Madrid by 3+ | 0–2 | Kylian Mbappé 60% |
| 2026-12-20 | es.1 | Sevilla v Real Racing | 56% / 19% / 25% | Sevilla 56% (36%–76%) | Sevilla by 1 | 2–1 | – |
| 2026-12-20 | es.1 | Valencia v Espanyol de | 44% / 27% / 29% | Valencia 44% (31%–59%) | Draw | 1–0 | – |
| 2026-12-20 | it.1 | Milan v Como | 35% / 24% / 41% | Como 41% (27%–57%) | Draw | 1–1 | Tasos Douvikas 28% |
| 2026-12-20 | it.1 | ACF Fiorentina v Bologna | 38% / 24% / 38% | ACF Fiorentina 38% (24%–54%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Roma v Juventus | 47% / 24% / 29% | Roma 47% (33%–62%) | Draw | 1–1 | Donyell Malen 32% |
| 2026-12-20 | it.1 | Atalanta BC v Napoli | 37% / 24% / 39% | Napoli 39% (26%–55%) | Draw | 1–1 | Rasmus Højlund 25% |
| 2026-12-20 | it.1 | Frosinone Calcio v SS Lazio | 33% / 20% / 46% | SS Lazio 46% (28%–68%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Genoa CFC v Udinese Calcio | 44% / 25% / 31% | Genoa CFC 44% (30%–60%) | Draw | 1–0 | – |
| 2026-12-20 | it.1 | Torino v Cagliari Calcio | 44% / 25% / 31% | Torino 44% (30%–60%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | US Lecce v Inter | 10% / 15% / 75% | Inter 75% (61%–88%) ★ | Inter by 3+ | 0–2 | Lautaro Martínez 32% |
| 2026-12-20 | it.1 | US Sassuolo v Parma Calcio | 46% / 24% / 30% | US Sassuolo 46% (31%–62%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Venezia v Monza | 42% / 24% / 34% | Venezia 42% (24%–61%) | Draw | 1–1 | – |
| 2026-12-20 | nl.1 | Feyenoord v Twente '65 | 45% / 22% / 34% | Feyenoord 45% (30%–60%) | Draw | 1–1 | Wout Weghorst 28% |
| 2026-12-20 | nl.1 | Go Ahead v Ajax | 24% / 19% / 57% | Ajax 57% (41%–74%) | Ajax by 1 | 1–2 | Tolu Arokodare 29% |
| 2026-12-20 | nl.1 | NEC v ADO Den | 65% / 17% / 19% | NEC 65% (46%–82%) ★ | NEC by 3+ | 2–1 | Bryan Linssen 47% |
| 2026-12-20 | nl.1 | PSV v PEC Zwolle | 85% / 9% / 6% | PSV 85% (74%–94%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 32% |
| 2026-12-20 | nl.1 | Cambuur-Leeuwarden v Groningen | 43% / 20% / 37% | Cambuur-Leeuwarden 43% (25%–64%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Nacional v Moreirense | 41% / 27% / 32% | Nacional 41% (27%–56%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Santa Clara v Vitória Guimarães | 41% / 29% / 30% | Santa Clara 41% (28%–56%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Estrela da v CS Marítimo | 43% / 24% / 34% | Estrela da 43% (24%–62%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Alverca v Gil Vicente | 36% / 26% / 37% | Gil Vicente 37% (23%–54%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Arouca v Casa Pia | 55% / 23% / 23% | Arouca 55% (39%–70%) | Arouca by 1 | 1–0 | – |
| 2026-12-20 | pt.1 | Famalicão v Porto | 20% / 25% / 55% | Porto 55% (40%–71%) | Porto by 1 | 0–1 | Samu 23% |
| 2026-12-20 | pt.1 | Rio Ave v Sport Lisboa | 8% / 13% / 79% | Sport Lisboa 79% (65%–91%) ★ | Sport Lisboa by 3+ | 0–2 | Jhon Durán 37% |
| 2026-12-20 | pt.1 | Sporting Clube v Académico de | 61% / 21% / 18% | Sporting Clube 61% (44%–78%) | Sporting Clube by 1 | 1–0 | Pau Víctor 26% |
| 2026-12-20 | pt.1 | Sporting v GD Estoril | 81% / 12% / 7% | Sporting 81% (69%–92%) ★ | Sporting by 3+ | 2–0 | Luis Suárez 54% |

### UEFA club-competition scenarios (5,000 minute-by-minute simulations each)

| Match | First goal H / none / A | Favourite wins after conceding first | Favourite trails / trails by 2 | Favourite drops a lead | Likeliest HT/FT | Late winner (level at 75') | Goal in each 15' block |
|---|---|---|---|---|---|---|---|
| Milan v Sunderland | 58% / 9% / 34% | Milan: 17% | 38% / 11% | 13% | H/H 31%, D/H 18% | 11% | 29% 32% 32% 33% 37% 40% |
| Bournemouth v Viktoria Plzeň | 70% / 7% / 24% | Bournemouth: 30% | 27% / 6% | 10% | H/H 45%, D/H 21% | 9% | 32% 35% 35% 36% 40% 44% |
| Ararat-Armenia v NEC | 32% / 5% / 64% | NEC: 29% | 37% / 12% | 12% | A/A 41%, D/A 18% | 10% | 36% 39% 40% 40% 45% 49% |
| AZ v Sturm Graz | 63% / 5% / 32% | AZ: 25% | 37% / 11% | 13% | H/H 37%, D/H 19% | 11% | 34% 37% 37% 38% 42% 46% |
| Bayer Leverkusen v Beşiktaş | 68% / 4% / 28% | Bayer Leverkusen: 33% | 33% / 9% | 13% | H/H 43%, D/H 20% | 10% | 36% 40% 40% 41% 45% 49% |
| Celje v Olympiakos SFP | 32% / 8% / 61% | Olympiakos SFP: 23% | 36% / 11% | 12% | A/A 36%, D/A 19% | 11% | 31% 34% 34% 35% 39% 42% |
| Red Bull v Sparta Praha | 59% / 3% / 37% | Red Bull: 26% | 45% / 16% | 16% | H/H 35%, D/H 16% | 12% | 39% 42% 43% 44% 48% 52% |
| H. Beer-Sheva v Juventus | 23% / 8% / 69% | Juventus: 32% | 25% / 5% | 8% | A/A 45%, D/A 21% | 9% | 30% 33% 33% 34% 38% 41% |
| Jagiellonia v Crystal Palace | 38% / 8% / 54% | Crystal Palace: 17% | 43% / 15% | 14% | A/A 29%, D/A 16% | 11% | 31% 33% 33% 35% 38% 42% |
| Lech Poznań v Ferencváros | 47% / 4% / 49% | Ferencváros: 17% | 56% / 26% | 19% | A/A 25%, H/H 22% | 12% | 38% 41% 42% 43% 47% 51% |
| Levski Sofia v Lillestrøm | 49% / 19% / 32% | Levski Sofia: 9% | 35% / 9% | 10% | D/D 25%, H/H 24% | 11% | 22% 23% 24% 25% 27% 30% |
| Olympique de v Celta de | 57% / 5% / 39% | Olympique de: 20% | 46% / 17% | 16% | H/H 31%, D/H 17% | 12% | 35% 38% 39% 39% 44% 48% |
| Olympique Lyonnais v Royale Union | 47% / 9% / 45% | Olympique Lyonnais: 10% | 51% / 20% | 15% | H/H 21%, A/A 20% | 11% | 30% 32% 32% 34% 37% 41% |
| Omonia v Celtic | 50% / 5% / 45% | Omonia: 15% | 54% / 23% | 18% | H/H 24%, A/A 21% | 12% | 35% 38% 38% 39% 43% 47% |
| RSC Anderlecht v Hoffenheim | 54% / 5% / 41% | RSC Anderlecht: 18% | 49% / 19% | 17% | H/H 28%, A/A 17% | 12% | 34% 38% 38% 39% 43% 47% |
| Sport Lisboa v OFI Heraklion | 82% / 2% / 16% | Sport Lisboa: 57% | 18% / 3% | 5% | H/H 66%, D/H 17% | 7% | 43% 47% 48% 48% 53% 57% |
| Stade Rennais v Dinamo Zagreb | 63% / 3% / 34% | Stade Rennais: 32% | 42% / 14% | 15% | H/H 41%, D/H 17% | 11% | 41% 45% 45% 46% 51% 55% |
| Aarhus v Twente '65 | 44% / 7% / 50% | Twente '65: 15% | 50% / 21% | 16% | A/A 25%, H/H 20% | 11% | 33% 35% 36% 36% 41% 44% |
| Brann v Sporting Clube | 43% / 8% / 49% | Sporting Clube: 14% | 49% / 20% | 16% | A/A 24%, H/H 19% | 11% | 31% 33% 34% 35% 39% 42% |
| Brighton & v Monaco | 67% / 5% / 28% | Brighton &: 29% | 32% / 8% | 12% | H/H 42%, D/H 20% | 10% | 34% 37% 38% 38% 42% 46% |
| Copenhagen v Lugano | 65% / 4% / 31% | Copenhagen: 29% | 37% / 12% | 14% | H/H 40%, D/H 18% | 11% | 37% 40% 41% 41% 46% 50% |
| Egnatia v Kauno Žalgiris | 69% / 6% / 25% | Egnatia: 30% | 29% / 7% | 11% | H/H 44%, D/H 21% | 10% | 34% 37% 37% 38% 42% 46% |
| Getafe v Inter Escaldes | 74% / 5% / 21% | Getafe: 37% | 24% / 5% | 8% | H/H 50%, D/H 21% | 9% | 35% 38% 38% 39% 43% 47% |
| Hajduk Split v Nordsjælland | 33% / 9% / 58% | Nordsjælland: 20% | 37% / 12% | 12% | A/A 33%, D/A 18% | 10% | 30% 33% 33% 34% 38% 41% |
| Heart of v Borac | 67% / 4% / 29% | Heart of: 32% | 34% / 10% | 12% | H/H 43%, D/H 19% | 11% | 37% 40% 41% 41% 46% 50% |
| Iberia Tbilisi v Crvena Zvezda | 25% / 8% / 68% | Crvena Zvezda: 31% | 27% / 6% | 9% | A/A 45%, D/A 20% | 9% | 32% 35% 35% 36% 40% 43% |
| Kairat Almaty v Univ. Craiova | 44% / 12% / 44% | Kairat Almaty: 9% | 49% / 19% | 13% | A/A 20%, H/H 20% | 11% | 27% 29% 29% 31% 34% 37% |
| KuPS Kuopio v CSKA Sofia | 43% / 14% / 44% | CSKA Sofia: 9% | 47% / 17% | 12% | D/D 21%, A/A 20% | 12% | 25% 27% 27% 29% 32% 35% |
| L. Red v Midtjylland | 22% / 6% / 72% | Midtjylland: 36% | 25% / 5% | 8% | A/A 50%, D/A 21% | 9% | 34% 37% 37% 38% 43% 46% |
| Mjällby v Pafos | 47% / 12% / 42% | Mjällby: 10% | 47% / 18% | 13% | H/H 22%, D/D 19% | 11% | 27% 30% 29% 31% 34% 38% |
| Riga v Atalanta BC | 25% / 5% / 70% | Atalanta BC: 35% | 29% / 7% | 10% | A/A 48%, D/A 20% | 9% | 36% 39% 40% 40% 45% 49% |
| Freiburg v Panathinaikos | 60% / 6% / 33% | Freiburg: 21% | 38% / 11% | 13% | H/H 34%, D/H 18% | 11% | 32% 35% 35% 36% 40% 44% |
| Sint-Truidense VV v Ajax | 47% / 4% / 49% | Ajax: 16% | 57% / 26% | 19% | A/A 24%, H/H 22% | 12% | 37% 41% 41% 42% 46% 50% |
| Thun v KAA Gent | 43% / 8% / 49% | KAA Gent: 14% | 49% / 20% | 15% | A/A 25%, H/H 19% | 11% | 31% 33% 34% 35% 38% 42% |
| Trabzonspor v Jablonec | 56% / 8% / 36% | Trabzonspor: 17% | 42% / 13% | 14% | H/H 30%, D/H 17% | 11% | 31% 33% 33% 35% 39% 42% |
| Ajax v Getafe | 63% / 8% / 28% | Ajax: 23% | 32% / 8% | 11% | H/H 37%, D/H 20% | 10% | 30% 32% 32% 34% 37% 41% |
| Monaco v L. Red | 91% / 1% / 8% | Monaco: 70% | 9% / 1% | 3% | H/H 78%, D/H 14% | 4% | 49% 52% 52% 53% 58% 62% |
| Atalanta BC v Mjällby | 76% / 5% / 19% | Atalanta BC: 43% | 21% / 4% | 7% | H/H 54%, D/H 21% | 8% | 36% 39% 40% 40% 44% 48% |
| Borac v Riga | 55% / 8% / 37% | Borac: 16% | 43% / 15% | 14% | H/H 30%, D/H 16% | 11% | 31% 34% 34% 35% 39% 42% |
| CSKA Sofia v Thun | 50% / 6% / 44% | CSKA Sofia: 14% | 51% / 22% | 16% | H/H 26%, A/A 20% | 11% | 33% 36% 36% 37% 41% 45% |
| Twente '65 v Kairat Almaty | 74% / 8% / 18% | Twente '65: 31% | 20% / 3% | 7% | H/H 49%, D/H 23% | 9% | 31% 34% 34% 35% 38% 42% |
| Crvena Zvezda v Trabzonspor | 52% / 6% / 42% | Crvena Zvezda: 16% | 50% / 20% | 16% | H/H 26%, A/A 19% | 12% | 34% 37% 37% 38% 42% 46% |
| Inter Escaldes v Aarhus | 38% / 4% / 59% | Aarhus: 24% | 45% / 18% | 15% | A/A 36%, D/A 15% | 10% | 38% 41% 42% 42% 47% 51% |
| Jablonec v Iberia Tbilisi | 80% / 6% / 14% | Jablonec: 43% | 16% / 2% | 6% | H/H 57%, D/H 22% | 8% | 34% 37% 38% 39% 42% 46% |
| KAA Gent v Brann | 53% / 9% / 38% | KAA Gent: 14% | 44% / 15% | 14% | H/H 27%, D/D 17% | 11% | 30% 32% 32% 34% 38% 41% |
| Kauno Žalgiris v Freiburg | 19% / 5% / 77% | Freiburg: 42% | 21% / 4% | 6% | A/A 55%, D/A 21% | 8% | 35% 39% 39% 39% 44% 47% |
| Lugano v Sint-Truidense VV | 51% / 3% / 46% | Lugano: 17% | 56% / 26% | 19% | H/H 26%, A/A 21% | 12% | 39% 42% 43% 43% 48% 52% |
| Midtjylland v Hajduk Split | 67% / 7% / 26% | Midtjylland: 26% | 29% / 7% | 10% | H/H 42%, D/H 20% | 10% | 32% 35% 35% 36% 40% 43% |
| Nordsjælland v KuPS Kuopio | 82% / 5% / 14% | Nordsjælland: 46% | 15% / 2% | 5% | H/H 60%, D/H 21% | 7% | 36% 39% 40% 40% 44% 48% |
| Pafos v Heart of | 52% / 5% / 42% | Pafos: 17% | 50% / 20% | 17% | H/H 27%, A/A 18% | 12% | 34% 37% 38% 38% 43% 47% |
| Panathinaikos v Brighton & | 35% / 8% / 57% | Brighton &: 19% | 39% / 12% | 13% | A/A 32%, D/A 18% | 11% | 30% 33% 33% 34% 38% 41% |
| Sporting Clube v Egnatia | 74% / 5% / 21% | Sporting Clube: 39% | 24% / 5% | 8% | H/H 52%, D/H 21% | 9% | 36% 39% 40% 40% 45% 48% |
| Univ. Craiova v Copenhagen | 40% / 7% / 53% | Copenhagen: 18% | 46% / 18% | 14% | A/A 29%, H/H 17% | 11% | 33% 35% 36% 36% 41% 44% |

★ = high-probability pick (≥60% and the low end of its range ≥45%).

## League offsets (shared by every club from the country in cross-border games)

| Country | Offset | ± |
|---|---|---|
| ENG | +0.49 | 0.03 |
| ESP | +0.34 | 0.03 |
| GER | +0.30 | 0.03 |
| FRA | +0.28 | 0.04 |
| ITA | +0.28 | 0.04 |
| DEN | +0.12 | 0.05 |
| POR | +0.09 | 0.04 |
| BEL | +0.08 | 0.04 |
| NOR | +0.05 | 0.05 |
| NED | +0.02 | 0.04 |
| TUR | -0.01 | 0.04 |
| CRO | -0.01 | 0.06 |

## Strongest clubs (expected goal difference per game vs a zero-rated side)

| Club | Strength | ± |
|---|---|---|
| FC Barcelona | +3.79 | 0.12 |
| FC Bayern München | +3.17 | 0.13 |
| Real Madrid CF | +3.09 | 0.13 |
| Paris Saint-Germain FC | +3.03 | 0.13 |
| Manchester City FC | +2.83 | 0.13 |
| FC Internazionale Milano | +2.65 | 0.13 |
| Arsenal FC | +2.57 | 0.14 |
| Liverpool FC | +2.51 | 0.13 |
| AS Roma | +2.24 | 0.13 |
| AFC Bournemouth | +2.18 | 0.13 |
| Brentford FC | +2.11 | 0.14 |
| Brighton & Hove Albion FC | +2.09 | 0.13 |
| Aston Villa FC | +2.08 | 0.13 |
| Club Atlético de Madrid | +2.07 | 0.13 |
| Sport Lisboa e Benfica | +2.06 | 0.14 |
| Chelsea FC | +1.99 | 0.14 |
| Como 1907 | +1.92 | 0.14 |
| Club Brugge KV | +1.89 | 0.13 |
| Manchester United FC | +1.89 | 0.13 |
| Leeds United FC | +1.88 | 0.14 |
