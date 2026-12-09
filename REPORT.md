# Model report

Generated 2026-12-09. Ratings include results up to 2026-12-08. Parameter set v3 (tuned 2026-10-21).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 16 files, 1861 league results this season, UEFA player stats 2026-27: 2045 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 459 matches: model log loss 0.985, market 0.971 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 618; log loss 0.985 (1.099 = guessing); most-likely outcome right 54%
- High-probability picks: 168, won 72% (they average 72% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.986 over 617 games

Champions League only:

- Scored predictions: 54; log loss 0.946 (1.099 = guessing); most-likely outcome right 63%
- High-probability picks: 21, won 71% (they average 74% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.927 over 54 games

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
| 0–20% | 15% | 16% | 393 |
| 20–40% | 27% | 27% | 901 |
| 40–60% | 49% | 48% | 372 |
| 60–80% | 68% | 69% | 159 |
| 80–100% | 86% | 76% | 29 |

## Walk-forward backtest (all history)

all 15087 matches log loss 0.993, accuracy 52%; Champions League 498 matches log loss 0.886, accuracy 61%

## Learning

- Last tuning check 2026-10-21: tuned — re-tune requested (new data sources)
- Settings: drift 0.00002/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0.25, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-08 Man Utd v Leipzig (cl): Drawn 1-1; the model gave the draw 18% and leaned Man Utd (60%). Ratings moved: Man Utd attack -0.014, defence +0.005; Leipzig attack -0.005, defence +0.016.
- 2026-12-08 Bayern v Slavia (cl): Upset: Bayern were 92% to win (high-probability pick); Slavia won 3-5, an outcome priced at 3%. Ratings moved: Bayern attack -0.007, defence -0.050; Slavia attack +0.119, defence +0.021.
- 2026-12-08 Villa v PSG (cl): Drawn 1-1; the model gave the draw 21% and leaned PSG (40%). Ratings moved: Villa attack -0.007, defence +0.008; PSG attack -0.006, defence +0.008.
- 2026-12-08 Roma v Sporting (cl): Drawn 0-0; the model gave the draw 21% and leaned Roma (49%). Ratings moved: Roma attack -0.020, defence +0.018; Sporting attack -0.013, defence +0.027.
- 2026-12-08 AEK Athen v Galatasaray (cl): Drawn 3-3; the model gave the draw 22% and leaned Galatasaray (43%). Ratings moved: AEK Athen attack +0.014, defence -0.018; Galatasaray attack +0.012, defence -0.015.
- 2026-12-07 Kasımpaşa v Göztepe (tr.1): Drawn 1-1; the model gave the draw 24% and leaned Kasımpaşa (39%). Ratings moved: Kasımpaşa attack -0.008, defence +0.002; Göztepe attack -0.003, defence +0.009.
- 2026-12-07 Panetolikos v Atromitos (gr.1): Close call: the pick Atromitos had only 42%; 2-1 was priced at 31%. Ratings moved: Panetolikos attack +0.009, defence +0.007; Atromitos attack -0.007, defence -0.007.
- 2026-12-06 Gençlerbirliği v Eyüpspor (tr.1): Drawn 0-0; the model gave the draw 25% and leaned Gençlerbirliği (46%). Ratings moved: Gençlerbirliği attack -0.013, defence +0.011; Eyüpspor attack -0.011, defence +0.009.
- 2026-12-06 Erzurumspor v Kocaelispor (tr.1): Drawn 2-2; the model gave the draw 30% and leaned Kocaelispor (40%). Ratings moved: Erzurumspor attack +0.036, defence -0.023; Kocaelispor attack +0.018, defence -0.013.
- 2026-12-06 Kalamata v Levadiakos (gr.1): Close call: the pick Levadiakos had only 43%; 3-1 was priced at 35%. Ratings moved: Kalamata attack +0.035, defence +0.027; Levadiakos attack -0.013, defence -0.012.
- 2026-12-06 Asteras Tripolis v AE Kifisias (gr.1): Close call: the pick Asteras Tripolis had only 44%; 1-4 was priced at 32%. Ratings moved: Asteras Tripolis attack -0.004, defence -0.018; AE Kifisias attack +0.025, defence +0.003.
- 2026-12-06 Burnley v Preston North (en.2): Drawn 1-1; the model gave the draw 22% and leaned Burnley (56%). Ratings moved: Burnley attack -0.002, defence -0.003; Preston North attack +0.003, defence +0.002.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-09 | cl | Arsenal v Real Madrid | 60% / 20% / 20% | Arsenal 60% (47%–73%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 31% |
| 2026-12-09 | cl | Dortmund v Inter | 40% / 21% / 39% | Dortmund 40% (26%–55%) | Draw | 1–1 | Serhou Guirassy 33% |
| 2026-12-09 | cl | LASK v Fenerbahçe | 31% / 20% / 49% | Fenerbahçe 49% (34%–66%) | Fenerbahçe by 1 | 1–2 | Kerem Aktürkoğlu 29% |
| 2026-12-09 | cl | Liverpool v Porto | 64% / 19% / 18% | Liverpool 64% (50%–77%) ★ | Liverpool by 1 | 2–1 | Dominik Szoboszlai 27% |
| 2026-12-09 | cl | PSV v Atlético | 39% / 20% / 42% | Atlético 42% (27%–57%) | Draw | 1–2 | Julián Alvarez 36% |
| 2026-12-09 | cl | Lens v Bodø/Glimt | 43% / 21% / 36% | Lens 43% (27%–60%) | Draw | 1–1 | Sondre Brunstad Fet 23% |
| 2026-12-09 | cl | Betis v Como | 43% / 21% / 37% | Betis 43% (28%–58%) | Draw | 1–1 | Tasos Douvikas 34% |
| 2026-12-09 | cl | ŠK Slovan v Shakhtar Donetsk | 23% / 21% / 56% | Shakhtar Donetsk 56% (38%–76%) | Shakhtar Donetsk by 1 | 0–1 | Pedrinho 19% |
| 2026-12-09 | cl | Stuttgart v Lille | 50% / 22% / 28% | Stuttgart 50% (37%–64%) | Stuttgart by 1 | 1–1 | Ermedin Demirović 21% |
| 2026-12-10 | el | Milan v Sunderland | 50% / 25% / 25% | Milan 50% (38%–63%) | Draw | 1–0 | Alphadjo Cisse 24% |
| 2026-12-10 | el | Bournemouth v Viktoria Plzeň | 67% / 20% / 13% | Bournemouth 67% (52%–81%) ★ | Bournemouth by 1 | 1–0 | Álvaro Rodríguez 30% |
| 2026-12-10 | el | Ararat-Armenia v NEC | 18% / 19% / 63% | NEC 63% (44%–82%) | NEC by 1 | 0–1 | Bryan Linssen 42% |
| 2026-12-10 | el | AZ v Sturm Graz | 57% / 22% / 22% | AZ 57% (43%–70%) | AZ by 1 | 1–0 | Mexx Meerdink 32% |
| 2026-12-10 | el | Bayer Leverkusen v Beşiktaş | 70% / 17% / 13% | Bayer Leverkusen 70% (58%–82%) ★ | Bayer Leverkusen by 3+ | 2–0 | Patrik Schick 37% |
| 2026-12-10 | el | Celje v Olympiakos SFP | 20% / 22% / 58% | Olympiakos SFP 58% (42%–75%) | Olympiakos SFP by 1 | 0–1 | Svit Sešlar 23% |
| 2026-12-10 | el | Red Bull v Sparta Praha | 54% / 20% / 26% | Red Bull 54% (37%–71%) | Red Bull by 1 | 2–1 | Bartosz Mazurek 24% |
| 2026-12-10 | el | H. Beer-Sheva v Juventus | 12% / 20% / 68% | Juventus 68% (50%–84%) ★ | Juventus by 1 | 0–1 | Nick Woltemade 30% |
| 2026-12-10 | el | Jagiellonia v Crystal Palace | 26% / 25% / 49% | Crystal Palace 49% (34%–67%) | Draw | 0–1 | Jean-Philippe Mateta 23% |
| 2026-12-10 | el | Lech Poznań v Ferencváros | 39% / 21% / 40% | Ferencváros 40% (22%–61%) | Draw | 1–1 | Kristoffer Zachariassen 34% |
| 2026-12-10 | el | Levski Sofia v Lillestrøm | 44% / 31% / 25% | Levski Sofia 44% (25%–66%) | Draw | 1–0 | Reinaldo 25% |
| 2026-12-10 | el | Olympique de v Celta de | 51% / 22% / 28% | Olympique de 51% (38%–65%) | Olympique de by 1 | 1–1 | Amine Gouiri 29% |
| 2026-12-10 | el | Olympique Lyonnais v Royale Union | 39% / 25% / 36% | Olympique Lyonnais 39% (27%–51%) | Draw | 1–1 | Guilherme Smith 18% |
| 2026-12-10 | el | Omonia v Celtic | 43% / 23% / 35% | Omonia 43% (27%–60%) | Draw | 1–1 | Camilo Durán 28% |
| 2026-12-10 | el | RSC Anderlecht v Hoffenheim | 48% / 22% / 30% | RSC Anderlecht 48% (35%–62%) | Draw | 1–1 | Mihajlo Cvetković 29% |
| 2026-12-10 | el | Sport Lisboa v OFI Heraklion | 88% / 8% / 4% | Sport Lisboa 88% (78%–95%) ★ | Sport Lisboa by 3+ | 3–0 | Jhon Durán 43% |
| 2026-12-10 | el | Stade Rennais v Dinamo Zagreb | 61% / 18% / 21% | Stade Rennais 61% (44%–77%) | Stade Rennais by 3+ | 2–1 | Dion Beljo 39% |
| 2026-12-10 | ecl | Aarhus v Twente '65 | 34% / 24% / 42% | Twente '65 42% (24%–63%) | Draw | 1–1 | Wout Weghorst 28% |
| 2026-12-10 | ecl | Brann v Sporting Clube | 35% / 25% / 40% | Sporting Clube 40% (25%–57%) | Draw | 1–1 | Niklas Castro 31% |
| 2026-12-10 | ecl | Brighton & v Monaco | 66% / 19% / 16% | Brighton & 66% (53%–78%) ★ | Brighton & by 1 | 2–0 | Georginio Rutter 27% |
| 2026-12-10 | ecl | Copenhagen v Lugano | 64% / 19% / 18% | Copenhagen 64% (45%–82%) | Copenhagen by 1 | 1–0 | Mohamed Elyounoussi 31% |
| 2026-12-10 | ecl | Egnatia v Kauno Žalgiris | 68% / 18% / 14% | Egnatia 68% (47%–87%) ★ | Egnatia by 3+ | 1–0 | Ildi Gruda 40% |
| 2026-12-10 | ecl | Getafe v Inter Escaldes | 78% / 14% / 8% | Getafe 78% (62%–91%) ★ | Getafe by 3+ | 2–0 | Borja Mayoral 37% |
| 2026-12-10 | ecl | Hajduk Split v Nordsjælland | 23% / 24% / 53% | Nordsjælland 53% (33%–77%) | Nordsjælland by 1 | 0–1 | Ibrahim Adel 27% |
| 2026-12-10 | ecl | Heart of v Borac | 62% / 20% / 18% | Heart of 62% (44%–79%) | Heart of by 1 | 1–0 | Sabah Kerjota 22% |
| 2026-12-10 | ecl | Iberia Tbilisi v Crvena Zvezda | 13% / 19% / 67% | Crvena Zvezda 67% (47%–86%) ★ | Crvena Zvezda by 1 | 0–1 | Vasilije Kostov 23% |
| 2026-12-10 | ecl | Kairat Almaty v Univ. Craiova | 38% / 28% / 35% | Kairat Almaty 38% (21%–57%) | Draw | 1–0 | Marc Gual 32% |
| 2026-12-10 | ecl | KuPS Kuopio v CSKA Sofia | 36% / 28% / 35% | KuPS Kuopio 36% (19%–55%) | Draw | 1–0 | Leandro Godoy 26% |
| 2026-12-10 | ecl | L. Red v Midtjylland | 10% / 16% / 74% | Midtjylland 74% (57%–89%) ★ | Midtjylland by 3+ | 0–2 | Mileta Rajovic 26% |
| 2026-12-10 | ecl | Mjällby v Pafos | 38% / 28% / 35% | Mjällby 38% (20%–58%) | Draw | 1–0 | Jacob Bergström 25% |
| 2026-12-10 | ecl | Riga v Atalanta BC | 12% / 16% / 72% | Atalanta BC 72% (54%–88%) ★ | Atalanta BC by 3+ | 0–2 | Giacomo Raspadori 28% |
| 2026-12-10 | ecl | Freiburg v Panathinaikos | 55% / 23% / 23% | Freiburg 55% (42%–68%) | Freiburg by 1 | 1–0 | Vincenzo Grifo 30% |
| 2026-12-10 | ecl | Sint-Truidense VV v Ajax | 37% / 22% / 41% | Ajax 41% (27%–56%) | Draw | 1–1 | Tolu Arokodare 23% |
| 2026-12-10 | ecl | Thun v KAA Gent | 33% / 24% / 43% | KAA Gent 43% (25%–65%) | Draw | 1–1 | Brighton Labeau 24% |
| 2026-12-10 | ecl | Trabzonspor v Jablonec | 49% / 24% / 27% | Trabzonspor 49% (31%–69%) | Draw | 1–0 | Mohamed Salah 34% |
| 2026-12-17 | ecl | Ajax v Getafe | 56% / 24% / 20% | Ajax 56% (44%–69%) | Ajax by 1 | 1–0 | Tolu Arokodare 23% |
| 2026-12-17 | ecl | Monaco v L. Red | 95% / 4% / 1% | Monaco 95% (88%–99%) ★ | Monaco by 3+ | 4–0 | Folarin Balogun 57% |
| 2026-12-17 | ecl | Atalanta BC v Mjällby | 81% / 12% / 6% | Atalanta BC 81% (66%–94%) ★ | Atalanta BC by 3+ | 2–0 | Giacomo Raspadori 31% |
| 2026-12-17 | ecl | Borac v Riga | 49% / 24% / 27% | Borac 49% (30%–70%) | Draw | 1–0 | Matej Deket 28% |
| 2026-12-17 | ecl | CSKA Sofia v Thun | 44% / 23% / 34% | CSKA Sofia 44% (21%–68%) | Draw | 1–1 | Leandro Godoy 37% |
| 2026-12-17 | ecl | Twente '65 v Kairat Almaty | 73% / 18% / 9% | Twente '65 73% (57%–86%) ★ | Twente '65 by 3+ | 1–0 | Wout Weghorst 36% |
| 2026-12-17 | ecl | Crvena Zvezda v Trabzonspor | 45% / 23% / 32% | Crvena Zvezda 45% (30%–62%) | Draw | 1–1 | Mohamed Salah 29% |
| 2026-12-17 | ecl | Inter Escaldes v Aarhus | 26% / 19% / 55% | Aarhus 55% (32%–81%) | Aarhus by 1 | 1–2 | Faysal Chouaib 27% |
| 2026-12-17 | ecl | Jablonec v Iberia Tbilisi | 82% / 13% / 5% | Jablonec 82% (65%–96%) ★ | Jablonec by 3+ | 2–0 | Antonín Růsek 35% |
| 2026-12-17 | ecl | KAA Gent v Brann | 47% / 25% / 28% | KAA Gent 47% (32%–63%) | Draw | 1–0 | Niklas Castro 27% |
| 2026-12-17 | ecl | Kauno Žalgiris v Freiburg | 9% / 15% / 77% | Freiburg 77% (60%–91%) ★ | Freiburg by 3+ | 0–2 | Vincenzo Grifo 39% |
| 2026-12-17 | ecl | Lugano v Sint-Truidense VV | 44% / 21% / 35% | Lugano 44% (27%–63%) | Draw | 1–1 | Albian Ajeti 27% |
| 2026-12-17 | ecl | Midtjylland v Hajduk Split | 65% / 20% / 14% | Midtjylland 65% (46%–83%) ★ | Midtjylland by 1 | 1–0 | Mileta Rajovic 22% |
| 2026-12-17 | ecl | Nordsjælland v KuPS Kuopio | 84% / 12% / 5% | Nordsjælland 84% (68%–95%) ★ | Nordsjælland by 3+ | 2–0 | Ibrahim Adel 41% |
| 2026-12-17 | ecl | Pafos v Heart of | 49% / 23% / 28% | Pafos 49% (32%–67%) | Draw | 1–1 | Lelê 20% |
| 2026-12-17 | ecl | Panathinaikos v Brighton & | 24% / 24% / 53% | Brighton & 53% (39%–67%) | Brighton & by 1 | 0–1 | Georginio Rutter 21% |
| 2026-12-17 | ecl | Sporting Clube v Egnatia | 77% / 14% / 9% | Sporting Clube 77% (62%–90%) ★ | Sporting Clube by 3+ | 2–0 | Pau Víctor 34% |
| 2026-12-17 | ecl | Univ. Craiova v Copenhagen | 29% / 23% / 48% | Copenhagen 48% (29%–69%) | Draw | 1–1 | Assad Al Hamlawi 25% |
| 2026-12-09 | en.2 | Derby County v Bristol City | 44% / 25% / 32% | Derby County 44% (32%–56%) | Draw | 1–1 | – |
| 2026-12-09 | en.2 | Lincoln City v Stoke City | 29% / 25% / 46% | Stoke City 46% (31%–63%) | Draw | 0–1 | – |
| 2026-12-09 | en.2 | Preston North v Portsmouth | 42% / 25% / 33% | Preston North 42% (31%–54%) | Draw | 1–1 | – |
| 2026-12-09 | en.2 | Southampton v Burnley | 52% / 22% / 26% | Southampton 52% (40%–64%) | Southampton by 1 | 1–1 | – |
| 2026-12-10 | en.3 | Leicester City v Sheffield Wednesday | 59% / 21% / 20% | Leicester City 59% (47%–71%) | Leicester City by 1 | 1–0 | – |
| 2026-12-11 | en.2 | Bolton Wanderers v Wrexham | 34% / 22% / 44% | Wrexham 44% (28%–62%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Köln v Leipzig | 27% / 21% / 52% | Leipzig 52% (39%–67%) | Leipzig by 1 | 1–2 | Antonio Nusa 26% |
| 2026-12-12 | de.1 | FSV Mainz v Freiburg | 42% / 23% / 35% | FSV Mainz 42% (31%–55%) | Draw | 1–1 | Vincenzo Grifo 25% |
| 2026-12-12 | de.1 | Dortmund v Augsburg | 68% / 17% / 15% | Dortmund 68% (56%–80%) ★ | Dortmund by 3+ | 2–0 | Serhou Guirassy 48% |
| 2026-12-12 | de.1 | Borussia Mönchengladbach v Eintracht Frankfurt | 39% / 21% / 40% | Eintracht Frankfurt 40% (27%–55%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Hamburger v Schalke | 54% / 23% / 23% | Hamburger 54% (36%–72%) | Hamburger by 1 | 1–0 | – |
| 2026-12-12 | de.1 | Paderborn v Elversberg | 46% / 20% / 33% | Paderborn 46% (24%–70%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Werder Bremen v Bayer Leverkusen | 24% / 21% / 55% | Bayer Leverkusen 55% (43%–69%) | Bayer Leverkusen by 1 | 1–2 | Patrik Schick 35% |
| 2026-12-12 | de.1 | Hoffenheim v Bayern | 15% / 14% / 71% | Bayern 71% (58%–83%) ★ | Bayern by 3+ | 1–3 | Harry Kane 51% |
| 2026-12-12 | de.1 | Stuttgart v Union Berlin | 69% / 17% / 14% | Stuttgart 69% (57%–80%) ★ | Stuttgart by 3+ | 2–0 | Ermedin Demirović 34% |
| 2026-12-12 | en.1 | Arsenal v Bournemouth | 61% / 22% / 16% | Arsenal 61% (51%–72%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 35% |
| 2026-12-12 | en.1 | Brighton & v Everton | 51% / 25% / 24% | Brighton & 51% (40%–63%) | Draw | 1–0 | Georginio Rutter 22% |
| 2026-12-12 | en.1 | Coventry City v Villa | 30% / 22% / 48% | Villa 48% (36%–62%) | Draw | 1–1 | Nicolas Jackson 34% |
| 2026-12-12 | en.1 | Crystal Palace v Man Utd | 36% / 23% / 41% | Man Utd 41% (30%–54%) | Draw | 1–1 | Bruno Fernandes 31% |
| 2026-12-12 | en.1 | Fulham v Brentford | 37% / 25% / 38% | Brentford 38% (27%–51%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Hull City v Tottenham Hotspur | 29% / 24% / 47% | Tottenham Hotspur 47% (36%–60%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Ipswich Town v Newcastle United | 30% / 22% / 49% | Newcastle United 49% (37%–63%) | Newcastle United by 1 | 1–1 | – |
| 2026-12-12 | en.1 | Liverpool v Leeds United | 52% / 23% / 25% | Liverpool 52% (41%–64%) | Liverpool by 1 | 1–1 | Dominik Szoboszlai 24% |
| 2026-12-12 | en.1 | Man City v Chelsea | 60% / 20% / 21% | Man City 60% (47%–71%) | Man City by 1 | 2–1 | Erling Haaland 46% |
| 2026-12-12 | en.1 | Sunderland v Nottingham Forest | 32% / 28% / 40% | Nottingham Forest 40% (30%–52%) | Draw | 0–1 | Timur Tutierov 14% |
| 2026-12-12 | en.2 | Blackburn Rovers v Derby County | 44% / 25% / 30% | Blackburn Rovers 44% (33%–56%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Cardiff City v Southampton | 28% / 21% / 51% | Southampton 51% (37%–66%) | Southampton by 1 | 1–1 | – |
| 2026-12-12 | en.2 | Charlton Athletic v Swansea City | 32% / 26% / 43% | Swansea City 43% (32%–56%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Lincoln City v Norwich City | 22% / 21% / 57% | Norwich City 57% (41%–75%) | Norwich City by 1 | 0–1 | – |
| 2026-12-12 | en.2 | Portsmouth v Birmingham City | 39% / 25% / 36% | Portsmouth 39% (27%–50%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Preston North v Middlesbrough | 29% / 24% / 47% | Middlesbrough 47% (35%–60%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Queens Park v Watford | 53% / 23% / 24% | Queens Park 53% (41%–65%) | Queens Park by 1 | 1–0 | – |
| 2026-12-12 | en.2 | Sheffield United v Burnley | 44% / 24% / 32% | Sheffield United 44% (32%–56%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Stoke City v West Bromwich | 35% / 27% / 38% | West Bromwich 38% (28%–50%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | West Ham v Bristol City | 64% / 20% / 17% | West Ham 64% (52%–75%) ★ | West Ham by 1 | 1–0 | – |
| 2026-12-12 | en.2 | Wolverhampton Wanderers v Millwall | 51% / 25% / 24% | Wolverhampton Wanderers 51% (39%–63%) | Draw | 1–0 | – |
| 2026-12-12 | fr.1 | AJ Auxerre v Toulouse | 34% / 25% / 41% | Toulouse 41% (30%–55%) | Draw | 1–1 | – |
| 2026-12-12 | fr.1 | Angers SCO v Strasbourg Alsace | 26% / 24% / 51% | Strasbourg Alsace 51% (38%–64%) | Strasbourg Alsace by 1 | 0–1 | – |
| 2026-12-12 | fr.1 | Lorient v Lille | 32% / 26% / 42% | Lille 42% (31%–55%) | Draw | 1–1 | Ayase Ueda 18% |
| 2026-12-12 | fr.1 | Le Havre v Le Mans | 41% / 24% / 36% | Le Havre 41% (25%–57%) | Draw | 1–1 | – |
| 2026-12-12 | fr.1 | OGC Nice v Lens | 34% / 24% / 42% | Lens 42% (31%–56%) | Draw | 1–1 | Florian Thauvin 16% |
| 2026-12-12 | fr.1 | PSG v Paris | 77% / 14% / 10% | PSG 77% (65%–86%) ★ | PSG by 3+ | 2–0 | Ousmane Dembélé 42% |
| 2026-12-12 | fr.1 | Stade Brestois v ES Troyes | 59% / 20% / 21% | Stade Brestois 59% (42%–76%) | Stade Brestois by 1 | 1–0 | – |
| 2026-12-12 | fr.1 | Stade Rennais v Monaco | 38% / 21% / 41% | Monaco 41% (28%–55%) | Draw | 1–1 | Folarin Balogun 30% |
| 2026-12-12 | nl.1 | Utrecht v Fortuna Sittard | 56% / 21% / 23% | Utrecht 56% (44%–69%) | Utrecht by 1 | 2–1 | – |
| 2026-12-12 | nl.1 | PEC Zwolle v SBV Excelsior | 41% / 23% / 36% | PEC Zwolle 41% (28%–55%) | Draw | 1–1 | – |
| 2026-12-12 | nl.1 | Heerenveen v Go Ahead | 48% / 22% / 31% | Heerenveen 48% (35%–61%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Atlético v Valencia | 68% / 18% / 13% | Atlético 68% (57%–79%) ★ | Atlético by 1 | 2–0 | Julián Alvarez 45% |
| 2026-12-13 | es.1 | Elche v Sevilla | 43% / 23% / 34% | Elche 43% (30%–57%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Levante v Deportivo Alavés | 40% / 24% / 36% | Levante 40% (27%–53%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Málaga v Barça | 5% / 8% / 87% | Barça 87% (73%–96%) ★ | Barça by 3+ | 0–3 | Anthony Gordon 58% |
| 2026-12-13 | es.1 | Deportivo La v Athletic Club | 31% / 25% / 44% | Athletic Club 44% (29%–62%) | Draw | 0–1 | – |
| 2026-12-13 | es.1 | Espanyol de v Celta de | 39% / 26% / 35% | Espanyol de 39% (28%–51%) | Draw | 1–1 | Pablo Durán 15% |
| 2026-12-13 | es.1 | Betis v Real Racing | 70% / 15% / 15% | Betis 70% (53%–85%) ★ | Betis by 3+ | 2–1 | Abde Ezzalzouli 36% |
| 2026-12-13 | es.1 | Real Madrid v CA Osasuna | 79% / 13% / 8% | Real Madrid 79% (69%–88%) ★ | Real Madrid by 3+ | 2–0 | Kylian Mbappé 66% |
| 2026-12-13 | es.1 | Real Sociedad v Getafe | 55% / 24% / 21% | Real Sociedad 55% (44%–67%) | Real Sociedad by 1 | 1–0 | Sergio Gómez 22% |
| 2026-12-13 | es.1 | Villarreal v Rayo Vallecano | 56% / 22% / 22% | Villarreal 56% (44%–68%) | Villarreal by 1 | 1–0 | Georges Mikautadze 23% |
| 2026-12-13 | fr.1 | Olympique Lyonnais v Olympique de | 46% / 22% / 32% | Olympique Lyonnais 46% (34%–59%) | Draw | 1–1 | Amine Gouiri 26% |
| 2026-12-13 | it.1 | Atalanta BC v Genoa CFC | 57% / 22% / 21% | Atalanta BC 57% (46%–69%) | Atalanta BC by 1 | 1–0 | Gianluca Scamacca 24% |
| 2026-12-13 | it.1 | Cagliari Calcio v Venezia | 46% / 25% / 29% | Cagliari Calcio 46% (32%–60%) | Draw | 1–0 | – |
| 2026-12-13 | it.1 | Como v Bologna | 54% / 23% / 24% | Como 54% (41%–66%) | Como by 1 | 1–0 | Tasos Douvikas 34% |
| 2026-12-13 | it.1 | Inter v Torino | 77% / 14% / 9% | Inter 77% (66%–87%) ★ | Inter by 3+ | 2–0 | Lautaro Martínez 32% |
| 2026-12-13 | it.1 | Juventus v Monza | 72% / 17% / 11% | Juventus 72% (60%–83%) ★ | Juventus by 3+ | 2–0 | Nick Woltemade 35% |
| 2026-12-13 | it.1 | Parma Calcio v ACF Fiorentina | 29% / 25% / 47% | ACF Fiorentina 47% (35%–60%) | Draw | 0–1 | – |
| 2026-12-13 | it.1 | SS Lazio v Roma | 30% / 25% / 46% | Roma 46% (34%–59%) | Draw | 1–1 | Donyell Malen 32% |
| 2026-12-13 | it.1 | Napoli v Milan | 42% / 24% / 33% | Napoli 42% (31%–54%) | Draw | 1–1 | Alphadjo Cisse 27% |
| 2026-12-13 | it.1 | Udinese Calcio v Frosinone Calcio | 40% / 21% / 38% | Udinese Calcio 40% (25%–56%) | Draw | 1–1 | – |
| 2026-12-13 | it.1 | US Lecce v US Sassuolo | 36% / 25% / 39% | US Sassuolo 39% (28%–54%) | Draw | 1–1 | – |
| 2026-12-13 | nl.1 | Ajax v Cambuur-Leeuwarden | 75% / 13% / 12% | Ajax 75% (60%–88%) ★ | Ajax by 3+ | 3–1 | Tolu Arokodare 40% |
| 2026-12-13 | nl.1 | AZ v NEC | 53% / 20% / 27% | AZ 53% (40%–66%) | AZ by 1 | 2–1 | Mexx Meerdink 36% |
| 2026-12-13 | nl.1 | Groningen v Feyenoord | 26% / 20% / 54% | Feyenoord 54% (41%–68%) | Feyenoord by 1 | 1–2 | Anis Hadj Moussa 19% |
| 2026-12-13 | nl.1 | PSV v Telstar | 84% / 9% / 7% | PSV 84% (74%–92%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 32% |
| 2026-12-13 | nl.1 | Willem II v ADO Den | 39% / 23% / 38% | Willem II 39% (22%–57%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Académico de v Arouca | 38% / 23% / 39% | Arouca 39% (22%–58%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Casa Pia v Nacional | 41% / 27% / 32% | Casa Pia 41% (29%–53%) | Draw | 1–0 | – |
| 2026-12-13 | pt.1 | CS Marítimo v Rio Ave | 42% / 25% / 34% | CS Marítimo 42% (25%–60%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Porto v Estrela da | 78% / 15% / 7% | Porto 78% (68%–87%) ★ | Porto by 3+ | 2–0 | Samu 34% |
| 2026-12-13 | pt.1 | GD Estoril v Santa Clara | 38% / 26% / 36% | GD Estoril 38% (27%–51%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Gil Vicente v Sporting | 17% / 21% / 62% | Sporting 62% (50%–74%) ★ | Sporting by 1 | 0–1 | Luis Suárez 39% |
| 2026-12-13 | pt.1 | Moreirense v Famalicão | 31% / 28% / 41% | Famalicão 41% (30%–54%) | Draw | 0–1 | – |
| 2026-12-13 | pt.1 | Sport Lisboa v Sporting Clube | 59% / 21% / 19% | Sport Lisboa 59% (48%–71%) | Sport Lisboa by 1 | 1–0 | Jhon Durán 28% |
| 2026-12-13 | pt.1 | Vitória Guimarães v Alverca | 52% / 24% / 24% | Vitória Guimarães 52% (39%–66%) | Vitória Guimarães by 1 | 1–0 | – |
| 2026-12-18 | en.2 | West Bromwich v Sheffield United | 48% / 24% / 28% | West Bromwich 48% (37%–60%) | Draw | 1–0 | – |
| 2026-12-18 | nl.1 | Telstar v Willem II | 57% / 21% / 22% | Telstar 57% (42%–73%) | Telstar by 1 | 1–0 | – |
| 2026-12-19 | de.1 | Union Berlin v Hoffenheim | 32% / 22% / 46% | Hoffenheim 46% (33%–60%) | Draw | 1–1 | Adam Hložek 24% |
| 2026-12-19 | de.1 | FSV Mainz v Köln | 53% / 22% / 25% | FSV Mainz 53% (40%–66%) | FSV Mainz by 1 | 1–1 | – |
| 2026-12-19 | de.1 | Bayer Leverkusen v Eintracht Frankfurt | 66% / 17% / 17% | Bayer Leverkusen 66% (54%–78%) ★ | Bayer Leverkusen by 3+ | 2–1 | Patrik Schick 42% |
| 2026-12-19 | de.1 | Augsburg v Paderborn | 50% / 22% / 28% | Augsburg 50% (32%–68%) | Augsburg by 1 | 1–1 | – |
| 2026-12-19 | de.1 | Bayern v Werder Bremen | 85% / 9% / 6% | Bayern 85% (76%–92%) ★ | Bayern by 3+ | 3–0 | Harry Kane 56% |
| 2026-12-19 | de.1 | Schalke v Borussia Mönchengladbach | 32% / 23% / 46% | Borussia Mönchengladbach 46% (28%–66%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Leipzig v Dortmund | 40% / 22% / 38% | Leipzig 40% (28%–53%) | Draw | 1–1 | Serhou Guirassy 36% |
| 2026-12-19 | de.1 | Freiburg v Stuttgart | 41% / 22% / 37% | Freiburg 41% (29%–54%) | Draw | 1–1 | Vincenzo Grifo 30% |
| 2026-12-19 | de.1 | Elversberg v Hamburger | 50% / 21% / 30% | Elversberg 50% (31%–70%) | Elversberg by 1 | 1–1 | – |
| 2026-12-19 | en.1 | Bournemouth v Coventry City | 60% / 19% / 20% | Bournemouth 60% (48%–73%) ★ | Bournemouth by 1 | 2–1 | Álvaro Rodríguez 36% |
| 2026-12-19 | en.1 | Arsenal v Man Utd | 68% / 19% / 13% | Arsenal 68% (57%–78%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 40% |
| 2026-12-19 | en.1 | Brentford v Newcastle United | 45% / 23% / 32% | Brentford 45% (33%–58%) | Draw | 1–1 | – |
| 2026-12-19 | en.1 | Brighton & v Ipswich Town | 64% / 19% / 17% | Brighton & 64% (51%–75%) ★ | Brighton & by 1 | 2–0 | Georginio Rutter 31% |
| 2026-12-19 | en.1 | Chelsea v Villa | 42% / 23% / 35% | Chelsea 42% (31%–55%) | Draw | 1–1 | Nicolas Jackson 29% |
| 2026-12-19 | en.1 | Leeds United v Fulham | 49% / 25% / 26% | Leeds United 49% (38%–61%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Liverpool v Tottenham Hotspur | 58% / 21% / 21% | Liverpool 58% (46%–70%) | Liverpool by 1 | 2–1 | Dominik Szoboszlai 27% |
| 2026-12-19 | en.1 | Man City v Hull City | 76% / 14% / 10% | Man City 76% (65%–85%) ★ | Man City by 3+ | 2–0 | Erling Haaland 52% |
| 2026-12-19 | en.1 | Nottingham Forest v Everton | 44% / 27% / 29% | Nottingham Forest 44% (33%–55%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Sunderland v Crystal Palace | 39% / 27% / 34% | Sunderland 39% (28%–50%) | Draw | 1–0 | Jean-Philippe Mateta 17% |
| 2026-12-19 | en.2 | Birmingham City v West Ham | 33% / 24% / 43% | West Ham 43% (31%–56%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Bristol City v Cardiff City | 52% / 22% / 27% | Bristol City 52% (38%–65%) | Bristol City by 1 | 1–1 | – |
| 2026-12-19 | en.2 | Burnley v Stoke City | 51% / 25% / 24% | Burnley 51% (39%–63%) | Burnley by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Derby County v Lincoln City | 61% / 20% / 18% | Derby County 61% (46%–76%) ★ | Derby County by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Middlesbrough v Portsmouth | 59% / 22% / 19% | Middlesbrough 59% (47%–71%) | Middlesbrough by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Millwall v Charlton Athletic | 56% / 24% / 19% | Millwall 56% (44%–69%) | Millwall by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Norwich City v Wolverhampton Wanderers | 40% / 24% / 36% | Norwich City 40% (29%–52%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Southampton v Blackburn Rovers | 60% / 21% / 19% | Southampton 60% (48%–72%) | Southampton by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Swansea City v Preston North | 54% / 22% / 24% | Swansea City 54% (42%–66%) | Swansea City by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Watford v Bolton Wanderers | 51% / 21% / 27% | Watford 51% (35%–68%) | Watford by 1 | 1–1 | – |
| 2026-12-19 | en.2 | Wrexham v Queens Park | 45% / 24% / 30% | Wrexham 45% (34%–58%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Utrecht v Heerenveen | 46% / 22% / 33% | Utrecht 46% (33%–59%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Fortuna Sittard v Sparta Rotterdam | 42% / 24% / 34% | Fortuna Sittard 42% (30%–55%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | SBV Excelsior v AZ | 24% / 20% / 55% | AZ 55% (43%–69%) | AZ by 1 | 1–2 | Mexx Meerdink 35% |

### UEFA club-competition scenarios (5,000 minute-by-minute simulations each)

| Match | First goal H / none / A | Favourite wins after conceding first | Favourite trails / trails by 2 | Favourite drops a lead | Likeliest HT/FT | Late winner (level at 75') | Goal in each 15' block |
|---|---|---|---|---|---|---|---|
| Arsenal v Real Madrid | 63% / 5% / 32% | Arsenal: 25% | 38% / 11% | 13% | H/H 38%, D/H 19% | 11% | 35% 38% 38% 39% 43% 47% |
| Dortmund v Inter | 49% / 3% / 48% | Dortmund: 16% | 59% / 28% | 20% | A/A 23%, H/H 23% | 12% | 40% 43% 44% 44% 48% 53% |
| LASK v Fenerbahçe | 43% / 3% / 55% | Fenerbahçe: 23% | 52% / 22% | 19% | A/A 31%, H/H 17% | 11% | 41% 44% 45% 46% 50% 55% |
| Liverpool v Porto | 64% / 4% / 32% | Liverpool: 31% | 37% / 11% | 14% | H/H 40%, D/H 19% | 11% | 37% 40% 41% 41% 46% 50% |
| PSV v Atlético | 49% / 2% / 50% | Atlético: 19% | 60% / 30% | 22% | A/A 25%, H/H 23% | 12% | 43% 46% 47% 48% 53% 57% |
| Lens v Bodø/Glimt | 51% / 3% / 46% | Lens: 18% | 56% / 26% | 19% | H/H 26%, A/A 21% | 12% | 40% 43% 44% 44% 49% 53% |
| Betis v Como | 51% / 3% / 47% | Betis: 18% | 58% / 27% | 20% | H/H 25%, A/A 22% | 12% | 41% 44% 45% 45% 50% 54% |
| ŠK Slovan v Shakhtar Donetsk | 35% / 5% / 60% | Shakhtar Donetsk: 25% | 41% / 14% | 14% | A/A 36%, D/A 17% | 11% | 35% 38% 38% 39% 43% 47% |
| Stuttgart v Lille | 56% / 4% / 39% | Stuttgart: 21% | 47% / 18% | 17% | H/H 30%, D/H 16% | 12% | 36% 39% 40% 40% 44% 48% |
| Milan v Sunderland | 56% / 9% / 35% | Milan: 16% | 40% / 12% | 13% | H/H 30%, D/H 18% | 11% | 29% 32% 32% 33% 37% 40% |
| Bournemouth v Viktoria Plzeň | 69% / 8% / 23% | Bournemouth: 25% | 26% / 5% | 9% | H/H 43%, D/H 21% | 10% | 30% 33% 33% 34% 38% 42% |
| Ararat-Armenia v NEC | 31% / 4% / 64% | NEC: 29% | 36% / 11% | 12% | A/A 41%, D/A 18% | 10% | 36% 39% 40% 40% 45% 49% |
| AZ v Sturm Graz | 61% / 6% / 33% | AZ: 23% | 39% / 11% | 14% | H/H 35%, D/H 19% | 11% | 33% 36% 36% 37% 41% 45% |
| Bayer Leverkusen v Beşiktaş | 69% / 4% / 26% | Bayer Leverkusen: 36% | 30% / 7% | 11% | H/H 46%, D/H 20% | 10% | 36% 40% 40% 41% 45% 49% |
| Celje v Olympiakos SFP | 32% / 7% / 61% | Olympiakos SFP: 23% | 36% / 11% | 12% | A/A 36%, D/A 19% | 11% | 32% 35% 35% 36% 40% 43% |
| Red Bull v Sparta Praha | 58% / 4% / 38% | Red Bull: 24% | 46% / 17% | 16% | H/H 34%, D/H 16% | 12% | 38% 41% 42% 42% 47% 51% |
| H. Beer-Sheva v Juventus | 23% / 9% / 69% | Juventus: 31% | 25% / 5% | 8% | A/A 44%, D/A 22% | 9% | 30% 32% 33% 34% 37% 40% |
| Jagiellonia v Crystal Palace | 37% / 9% / 55% | Crystal Palace: 17% | 41% / 14% | 13% | A/A 30%, D/A 17% | 11% | 30% 32% 32% 34% 37% 41% |
| Lech Poznań v Ferencváros | 48% / 4% / 48% | Ferencváros: 16% | 57% / 27% | 19% | A/A 24%, H/H 23% | 12% | 38% 41% 41% 42% 46% 50% |
| Levski Sofia v Lillestrøm | 49% / 18% / 33% | Levski Sofia: 10% | 36% / 10% | 10% | D/D 25%, H/H 24% | 11% | 22% 24% 24% 26% 28% 31% |
| Olympique de v Celta de | 57% / 4% / 39% | Olympique de: 21% | 47% / 17% | 17% | H/H 31%, D/H 16% | 11% | 36% 39% 39% 40% 44% 48% |
| Olympique Lyonnais v Royale Union | 47% / 8% / 45% | Olympique Lyonnais: 11% | 52% / 21% | 16% | H/H 22%, A/A 20% | 11% | 30% 33% 33% 34% 38% 41% |
| Omonia v Celtic | 51% / 5% / 44% | Omonia: 16% | 53% / 22% | 17% | H/H 25%, A/A 20% | 12% | 34% 38% 38% 38% 43% 47% |
| RSC Anderlecht v Hoffenheim | 55% / 5% / 41% | RSC Anderlecht: 18% | 48% / 19% | 17% | H/H 28%, A/A 17% | 12% | 34% 38% 38% 39% 43% 47% |
| Sport Lisboa v OFI Heraklion | 82% / 2% / 16% | Sport Lisboa: 57% | 17% / 3% | 5% | H/H 66%, D/H 18% | 7% | 43% 46% 47% 48% 52% 56% |
| Stade Rennais v Dinamo Zagreb | 62% / 3% / 35% | Stade Rennais: 29% | 42% / 14% | 15% | H/H 39%, D/H 17% | 11% | 40% 43% 44% 44% 49% 53% |
| Aarhus v Twente '65 | 44% / 7% / 49% | Twente '65: 15% | 51% / 21% | 16% | A/A 25%, H/H 20% | 11% | 33% 35% 36% 37% 41% 44% |
| Brann v Sporting Clube | 45% / 7% / 48% | Sporting Clube: 14% | 51% / 21% | 16% | A/A 23%, H/H 20% | 11% | 31% 34% 34% 35% 39% 43% |
| Brighton & v Monaco | 67% / 5% / 28% | Brighton &: 30% | 33% / 9% | 12% | H/H 42%, D/H 20% | 10% | 34% 38% 38% 39% 43% 47% |
| Copenhagen v Lugano | 65% / 5% / 31% | Copenhagen: 29% | 36% / 10% | 13% | H/H 40%, D/H 19% | 10% | 36% 39% 40% 40% 44% 49% |
| Egnatia v Kauno Žalgiris | 69% / 6% / 25% | Egnatia: 30% | 29% / 7% | 11% | H/H 44%, D/H 21% | 10% | 34% 37% 37% 38% 42% 46% |
| Getafe v Inter Escaldes | 75% / 4% / 21% | Getafe: 41% | 23% / 4% | 8% | H/H 53%, D/H 21% | 9% | 37% 39% 40% 41% 45% 49% |
| Hajduk Split v Nordsjælland | 33% / 9% / 58% | Nordsjælland: 20% | 37% / 12% | 13% | A/A 33%, D/A 18% | 11% | 30% 32% 32% 34% 37% 41% |
| Heart of v Borac | 64% / 5% / 31% | Heart of: 26% | 36% / 10% | 13% | H/H 39%, D/H 19% | 10% | 34% 37% 38% 38% 42% 46% |
| Iberia Tbilisi v Crvena Zvezda | 25% / 7% / 68% | Crvena Zvezda: 31% | 27% / 6% | 9% | A/A 45%, D/A 20% | 10% | 32% 34% 35% 36% 40% 43% |
| Kairat Almaty v Univ. Craiova | 45% / 12% / 43% | Kairat Almaty: 9% | 48% / 18% | 13% | H/H 21%, D/D 20% | 11% | 27% 29% 29% 31% 34% 37% |
| KuPS Kuopio v CSKA Sofia | 44% / 13% / 43% | KuPS Kuopio: 8% | 48% / 18% | 13% | D/D 21%, A/A 20% | 12% | 25% 28% 28% 29% 32% 36% |
| L. Red v Midtjylland | 22% / 6% / 73% | Midtjylland: 37% | 24% / 5% | 8% | A/A 50%, D/A 21% | 9% | 34% 37% 37% 38% 43% 46% |
| Mjällby v Pafos | 45% / 12% / 43% | Mjällby: 9% | 48% / 19% | 14% | H/H 21%, D/D 20% | 11% | 27% 29% 29% 31% 34% 37% |
| Riga v Atalanta BC | 24% / 4% / 72% | Atalanta BC: 36% | 27% / 6% | 9% | A/A 49%, D/A 20% | 9% | 36% 39% 40% 40% 45% 49% |
| Freiburg v Panathinaikos | 59% / 7% / 34% | Freiburg: 20% | 39% / 11% | 13% | H/H 34%, D/H 18% | 11% | 32% 34% 35% 36% 40% 43% |
| Sint-Truidense VV v Ajax | 47% / 4% / 49% | Ajax: 17% | 56% / 25% | 18% | A/A 24%, H/H 21% | 12% | 36% 40% 40% 41% 45% 49% |
| Thun v KAA Gent | 43% / 7% / 51% | KAA Gent: 15% | 49% / 20% | 15% | A/A 26%, H/H 19% | 11% | 32% 35% 35% 36% 40% 44% |
| Trabzonspor v Jablonec | 55% / 8% / 37% | Trabzonspor: 16% | 43% / 14% | 14% | H/H 29%, D/H 17% | 11% | 31% 33% 33% 35% 38% 42% |
| Ajax v Getafe | 61% / 9% / 31% | Ajax: 19% | 35% / 9% | 12% | H/H 34%, D/H 19% | 11% | 29% 32% 32% 33% 37% 40% |
| Monaco v L. Red | 90% / 1% / 9% | Monaco: 70% | 10% / 1% | 3% | H/H 79%, D/H 14% | 4% | 49% 52% 53% 53% 58% 62% |
| Atalanta BC v Mjällby | 78% / 5% / 17% | Atalanta BC: 45% | 19% / 3% | 6% | H/H 57%, D/H 21% | 8% | 37% 39% 40% 41% 45% 49% |
| Borac v Riga | 55% / 9% / 37% | Borac: 16% | 42% / 14% | 14% | H/H 29%, D/D 17% | 11% | 30% 33% 33% 34% 38% 41% |
| CSKA Sofia v Thun | 51% / 6% / 43% | CSKA Sofia: 15% | 51% / 22% | 16% | H/H 26%, A/A 20% | 12% | 34% 37% 37% 38% 42% 46% |
| Twente '65 v Kairat Almaty | 73% / 8% / 19% | Twente '65: 31% | 21% / 3% | 7% | H/H 47%, D/H 23% | 9% | 30% 33% 33% 34% 38% 41% |
| Crvena Zvezda v Trabzonspor | 53% / 6% / 42% | Crvena Zvezda: 16% | 49% / 19% | 16% | H/H 27%, A/A 18% | 12% | 33% 36% 36% 37% 42% 46% |
| Inter Escaldes v Aarhus | 38% / 4% / 59% | Aarhus: 25% | 45% / 18% | 16% | A/A 36%, D/A 15% | 11% | 39% 42% 43% 43% 48% 52% |
| Jablonec v Iberia Tbilisi | 81% / 6% / 14% | Jablonec: 45% | 15% / 2% | 5% | H/H 57%, D/H 22% | 8% | 35% 37% 38% 39% 42% 46% |
| KAA Gent v Brann | 54% / 8% / 38% | KAA Gent: 15% | 44% / 15% | 14% | H/H 28%, D/D 16% | 11% | 30% 33% 33% 34% 38% 42% |
| Kauno Žalgiris v Freiburg | 20% / 5% / 75% | Freiburg: 41% | 22% / 4% | 7% | A/A 53%, D/A 21% | 9% | 35% 38% 38% 39% 43% 47% |
| Lugano v Sint-Truidense VV | 52% / 4% / 44% | Lugano: 17% | 54% / 23% | 19% | H/H 27%, A/A 20% | 12% | 38% 41% 41% 42% 46% 50% |
| Midtjylland v Hajduk Split | 67% / 8% / 25% | Midtjylland: 25% | 28% / 6% | 10% | H/H 42%, D/H 20% | 10% | 31% 34% 34% 35% 39% 42% |
| Nordsjælland v KuPS Kuopio | 81% / 5% / 14% | Nordsjælland: 45% | 15% / 2% | 5% | H/H 59%, D/H 22% | 8% | 36% 39% 39% 40% 44% 48% |
| Pafos v Heart of | 55% / 6% / 39% | Pafos: 18% | 45% / 17% | 15% | H/H 29%, D/H 17% | 11% | 33% 36% 36% 37% 41% 45% |
| Panathinaikos v Brighton & | 35% / 8% / 57% | Brighton &: 19% | 39% / 12% | 13% | A/A 32%, D/A 18% | 11% | 30% 33% 33% 34% 38% 42% |
| Sporting Clube v Egnatia | 74% / 4% / 21% | Sporting Clube: 41% | 24% / 5% | 8% | H/H 52%, D/H 20% | 9% | 37% 40% 41% 41% 45% 49% |
| Univ. Craiova v Copenhagen | 40% / 7% / 54% | Copenhagen: 18% | 45% / 17% | 15% | A/A 29%, D/A 16% | 11% | 32% 35% 35% 36% 40% 44% |

★ = high-probability pick (≥60% and the low end of its range ≥45%).

## League offsets (shared by every club from the country in cross-border games)

| Country | Offset | ± |
|---|---|---|
| ENG | +0.50 | 0.05 |
| ESP | +0.35 | 0.05 |
| GER | +0.30 | 0.05 |
| ITA | +0.27 | 0.05 |
| FRA | +0.27 | 0.05 |
| BEL | +0.11 | 0.06 |
| DEN | +0.10 | 0.06 |
| POR | +0.09 | 0.06 |
| NOR | +0.06 | 0.06 |
| NED | +0.03 | 0.05 |
| TUR | +0.01 | 0.06 |
| CRO | -0.02 | 0.07 |

## Strongest clubs (expected goal difference per game vs a zero-rated side)

| Club | Strength | ± |
|---|---|---|
| FC Barcelona | +3.47 | 0.11 |
| FC Bayern München | +3.06 | 0.11 |
| Real Madrid CF | +2.77 | 0.11 |
| Paris Saint-Germain FC | +2.76 | 0.11 |
| Manchester City FC | +2.75 | 0.11 |
| Arsenal FC | +2.63 | 0.12 |
| Liverpool FC | +2.55 | 0.11 |
| FC Internazionale Milano | +2.50 | 0.12 |
| Chelsea FC | +2.03 | 0.12 |
| Club Atlético de Madrid | +2.01 | 0.11 |
| Aston Villa FC | +2.01 | 0.11 |
| AFC Bournemouth | +1.99 | 0.12 |
| Brentford FC | +1.97 | 0.12 |
| Brighton & Hove Albion FC | +1.95 | 0.12 |
| Newcastle United FC | +1.93 | 0.12 |
| AS Roma | +1.92 | 0.12 |
| Sport Lisboa e Benfica | +1.86 | 0.12 |
| Leeds United FC | +1.84 | 0.12 |
| Manchester United FC | +1.83 | 0.11 |
| Club Brugge KV | +1.83 | 0.12 |
