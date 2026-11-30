# Model report

Generated 2026-11-30. Ratings include results up to 2026-11-26. Parameter set v3 (tuned 2026-10-21).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), UEFA player stats 2026-27: 2044 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

## Live record (predictions frozen before kick-off)

- Scored predictions: 150; log loss 0.970 (1.099 = guessing); most-likely outcome right 59%
- High-probability picks: 57, won 63% (they average 73% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.966 over 150 games

Champions League only:

- Scored predictions: 45; log loss 0.860 (1.099 = guessing); most-likely outcome right 67%
- High-probability picks: 19, won 74% (they average 73% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.842 over 45 games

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
| 0–20% | 14% | 20% | 137 |
| 20–40% | 27% | 23% | 175 |
| 40–60% | 50% | 58% | 74 |
| 60–80% | 68% | 58% | 52 |
| 80–100% | 85% | 75% | 12 |

## Walk-forward backtest (all history)

all 10087 matches log loss 0.980, accuracy 53%; Champions League 489 matches log loss 0.881, accuracy 61%

## Learning

- Last tuning check 2026-10-21: tuned — re-tune requested (new data sources)
- Settings: drift 0.00002/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0.25, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-11-26 Viktoria Plzeň v Sport Lisboa (el): Close call: the pick Sport Lisboa had only 53%; 4-0 was priced at 23%. Ratings moved: Viktoria Plzeň attack +0.074, defence +0.039; Sport Lisboa attack -0.013, defence -0.042.
- 2026-11-26 Sunderland v Jagiellonia (el): Drawn 1-1; the model gave the draw 22% and leaned Sunderland (63%). Ratings moved: Sunderland attack -0.014, defence -0.006; Jagiellonia attack +0.007, defence +0.017.
- 2026-11-26 Royale Union v Lech Poznań (el): Drawn 2-2; the model gave the draw 13% and leaned Royale Union (78%). Ratings moved: Royale Union attack -0.013, defence -0.022; Lech Poznań attack +0.027, defence +0.017.
- 2026-11-26 Olympiakos SFP v Milan (el): Close call: the pick Olympiakos SFP had only 46%; 2-4 was priced at 28%. Ratings moved: Olympiakos SFP attack +0.011, defence -0.056; Milan attack +0.035, defence -0.009.
- 2026-11-26 Olympique Lyonnais v Lillestrøm (el): Drawn 0-0; the model gave the draw 14% and leaned Olympique Lyonnais (77%). Ratings moved: Olympique Lyonnais attack -0.023, defence +0.008; Lillestrøm attack -0.039, defence +0.138.
- 2026-11-26 NEC v Stade Rennais (el): Close call: the pick Stade Rennais had only 43%; 3-1 was priced at 35%. Ratings moved: NEC attack +0.016, defence +0.008; Stade Rennais attack -0.009, defence -0.019.
- 2026-11-26 Ferencváros v Celje (el): Drawn 0-0; the model gave the draw 13% and leaned Ferencváros (76%). Ratings moved: Ferencváros attack -0.049, defence +0.019; Celje attack -0.018, defence +0.044.
- 2026-11-26 Sparta Praha v AZ (el): Close call: the pick Sparta Praha had only 40%; 2-4 was priced at 37%. Ratings moved: Sparta Praha attack +0.012, defence -0.054; AZ attack +0.027, defence -0.006.
- 2026-11-26 Kauno Žalgiris v Riga (ecl): Close call: the pick Riga had only 45%; 2-0 was priced at 30%. Ratings moved: Kauno Žalgiris attack +0.041, defence +0.033; Riga attack -0.040, defence -0.027.
- 2026-11-26 KAA Gent v Crvena Zvezda (ecl): Drawn 1-1; the model gave the draw 24% and leaned KAA Gent (46%). Ratings moved: KAA Gent attack -0.008, defence +0.003; Crvena Zvezda attack -0.004, defence +0.010.
- 2026-11-26 Inter Escaldes v Copenhagen (ecl): Upset: Copenhagen were 74% to win (high-probability pick); Inter Escaldes won 2-0, an outcome priced at 12%. Ratings moved: Inter Escaldes attack +0.036, defence +0.067; Copenhagen attack -0.052, defence -0.032.
- 2026-11-26 Iberia Tbilisi v Getafe (ecl): Upset: Getafe were 69% to win (high-probability pick); Iberia Tbilisi won 1-0, an outcome priced at 10%. Ratings moved: Iberia Tbilisi attack +0.023, defence +0.047; Getafe attack -0.024, defence -0.007.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-08 | cl | AEK Athen v Galatasaray | 35% / 22% / 43% | Galatasaray 43% (27%–62%) | Draw | 1–1 | Victor Osimhen 27% |
| 2026-12-08 | cl | Roma v Sporting | 48% / 21% / 31% | Roma 48% (33%–64%) | Draw | 2–1 | Donyell Malen 33% |
| 2026-12-08 | cl | Villa v PSG | 40% / 21% / 39% | Villa 40% (26%–54%) | Draw | 1–1 | Ousmane Dembélé 26% |
| 2026-12-08 | cl | Barça v Man City | 50% / 18% / 32% | Barça 50% (34%–67%) | Barça by 1 | 2–1 | Anthony Gordon 38% |
| 2026-12-08 | cl | Bayern v Slavia | 92% / 5% / 3% | Bayern 92% (83%–98%) ★ | Bayern by 3+ | 4–0 | Harry Kane 59% |
| 2026-12-08 | cl | Man Utd v Leipzig | 60% / 18% / 21% | Man Utd 60% (45%–75%) ★ | Man Utd by 3+ | 2–1 | Bruno Fernandes 38% |
| 2026-12-08 | cl | Napoli v Brugge | 44% / 21% / 36% | Napoli 44% (28%–60%) | Draw | 1–1 | Nicolò Tresoldi 35% |
| 2026-12-08 | cl | Viking v Feyenoord | 50% / 18% / 31% | Viking 50% (30%–73%) | Viking by 1 | 2–1 | Peter Christiansen 26% |
| 2026-12-08 | cl | Villarreal v Sabah | 81% / 10% / 9% | Villarreal 81% (65%–93%) ★ | Villarreal by 3+ | 3–1 | Tani Oluwaseyi 29% |
| 2026-12-09 | cl | Arsenal v Real Madrid | 62% / 20% / 19% | Arsenal 62% (48%–75%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 33% |
| 2026-12-09 | cl | Dortmund v Inter | 44% / 21% / 35% | Dortmund 44% (29%–60%) | Draw | 1–1 | Serhou Guirassy 34% |
| 2026-12-09 | cl | LASK v Fenerbahçe | 22% / 20% / 58% | Fenerbahçe 58% (42%–76%) | Fenerbahçe by 1 | 1–2 | Kerem Aktürkoğlu 31% |
| 2026-12-09 | cl | Liverpool v Porto | 63% / 19% / 18% | Liverpool 63% (49%–76%) ★ | Liverpool by 1 | 2–1 | Dominik Szoboszlai 27% |
| 2026-12-09 | cl | PSV v Atlético | 41% / 20% / 40% | PSV 41% (26%–57%) | Draw | 2–1 | Julián Alvarez 36% |
| 2026-12-09 | cl | Lens v Bodø/Glimt | 43% / 21% / 36% | Lens 43% (26%–60%) | Draw | 1–1 | Sondre Brunstad Fet 24% |
| 2026-12-09 | cl | Betis v Como | 44% / 21% / 36% | Betis 44% (28%–60%) | Draw | 1–1 | Tasos Douvikas 33% |
| 2026-12-09 | cl | ŠK Slovan v Shakhtar Donetsk | 23% / 21% / 57% | Shakhtar Donetsk 57% (39%–77%) | Shakhtar Donetsk by 1 | 0–1 | Pedrinho 20% |
| 2026-12-09 | cl | Stuttgart v Lille | 52% / 22% / 27% | Stuttgart 52% (38%–66%) | Stuttgart by 1 | 1–1 | Ermedin Demirović 21% |
| 2026-12-10 | el | Milan v Sunderland | 49% / 25% / 26% | Milan 49% (35%–64%) | Draw | 1–0 | Alphadjo Cisse 25% |
| 2026-12-10 | el | Bournemouth v Viktoria Plzeň | 66% / 21% / 14% | Bournemouth 66% (51%–80%) ★ | Bournemouth by 1 | 1–0 | Álvaro Rodríguez 30% |
| 2026-12-10 | el | Ararat-Armenia v NEC | 19% / 19% / 63% | NEC 63% (43%–82%) | NEC by 1 | 1–2 | Bryan Linssen 43% |
| 2026-12-10 | el | AZ v Sturm Graz | 52% / 23% / 25% | AZ 52% (38%–67%) | AZ by 1 | 1–0 | Mexx Meerdink 29% |
| 2026-12-10 | el | Bayer Leverkusen v Beşiktaş | 72% / 17% / 12% | Bayer Leverkusen 72% (58%–85%) ★ | Bayer Leverkusen by 3+ | 2–0 | Patrik Schick 38% |
| 2026-12-10 | el | Celje v Olympiakos SFP | 20% / 21% / 60% | Olympiakos SFP 60% (43%–77%) | Olympiakos SFP by 1 | 0–1 | Svit Sešlar 24% |
| 2026-12-10 | el | Red Bull v Sparta Praha | 53% / 21% / 27% | Red Bull 53% (35%–71%) | Red Bull by 1 | 2–1 | Jonatan Braut Brunes 24% |
| 2026-12-10 | el | H. Beer-Sheva v Juventus | 13% / 21% / 67% | Juventus 67% (49%–84%) ★ | Juventus by 1 | 0–1 | Nick Woltemade 30% |
| 2026-12-10 | el | Jagiellonia v Crystal Palace | 26% / 25% / 49% | Crystal Palace 49% (34%–67%) | Draw | 0–1 | Jean-Philippe Mateta 22% |
| 2026-12-10 | el | Lech Poznań v Ferencváros | 40% / 21% / 39% | Lech Poznań 40% (22%–59%) | Draw | 1–1 | Kristoffer Zachariassen 34% |
| 2026-12-10 | el | Levski Sofia v Lillestrøm | 44% / 31% / 25% | Levski Sofia 44% (25%–66%) | Draw | 1–0 | Reinaldo 26% |
| 2026-12-10 | el | Olympique de v Celta de | 50% / 22% / 28% | Olympique de 50% (36%–65%) | Olympique de by 1 | 1–1 | Amine Gouiri 29% |
| 2026-12-10 | el | Olympique Lyonnais v Royale Union | 39% / 25% / 37% | Olympique Lyonnais 39% (25%–53%) | Draw | 1–1 | Guilherme Smith 18% |
| 2026-12-10 | el | Omonia v Celtic | 44% / 23% / 33% | Omonia 44% (27%–62%) | Draw | 1–1 | Camilo Durán 27% |
| 2026-12-10 | el | RSC Anderlecht v Hoffenheim | 54% / 21% / 24% | RSC Anderlecht 54% (39%–70%) | RSC Anderlecht by 1 | 1–1 | Mihajlo Cvetković 30% |
| 2026-12-10 | el | Sport Lisboa v OFI Heraklion | 85% / 9% / 6% | Sport Lisboa 85% (73%–94%) ★ | Sport Lisboa by 3+ | 3–0 | Jhon Durán 43% |
| 2026-12-10 | el | Stade Rennais v Dinamo Zagreb | 60% / 19% / 21% | Stade Rennais 60% (42%–76%) | Stade Rennais by 1 | 2–1 | Dion Beljo 37% |
| 2026-12-10 | ecl | Aarhus v Twente '65 | 37% / 24% / 39% | Twente '65 39% (22%–61%) | Draw | 1–1 | Wout Weghorst 27% |
| 2026-12-10 | ecl | Brann v Sporting Clube | 36% / 25% / 39% | Sporting Clube 39% (25%–57%) | Draw | 1–1 | Niklas Castro 32% |
| 2026-12-10 | ecl | Brighton & v Monaco | 64% / 19% / 17% | Brighton & 64% (50%–77%) ★ | Brighton & by 1 | 2–0 | Georginio Rutter 27% |
| 2026-12-10 | ecl | Copenhagen v Lugano | 64% / 19% / 18% | Copenhagen 64% (44%–81%) | Copenhagen by 1 | 1–0 | Mohamed Elyounoussi 31% |
| 2026-12-10 | ecl | Egnatia v Kauno Žalgiris | 68% / 18% / 14% | Egnatia 68% (47%–87%) ★ | Egnatia by 3+ | 1–0 | Ildi Gruda 40% |
| 2026-12-10 | ecl | Getafe v Inter Escaldes | 80% / 13% / 7% | Getafe 80% (64%–92%) ★ | Getafe by 3+ | 2–0 | Borja Mayoral 38% |
| 2026-12-10 | ecl | Hajduk Split v Nordsjælland | 24% / 24% / 52% | Nordsjælland 52% (31%–76%) | Draw | 0–1 | Ibrahim Adel 27% |
| 2026-12-10 | ecl | Heart of v Borac | 58% / 21% / 20% | Heart of 58% (40%–78%) | Heart of by 1 | 1–0 | Sabah Kerjota 20% |
| 2026-12-10 | ecl | Iberia Tbilisi v Crvena Zvezda | 14% / 20% / 67% | Crvena Zvezda 67% (47%–86%) ★ | Crvena Zvezda by 1 | 0–1 | Vasilije Kostov 24% |
| 2026-12-10 | ecl | Kairat Almaty v Univ. Craiova | 38% / 28% / 34% | Kairat Almaty 38% (21%–58%) | Draw | 1–0 | Marc Gual 32% |
| 2026-12-10 | ecl | KuPS Kuopio v CSKA Sofia | 36% / 28% / 36% | KuPS Kuopio 36% (19%–55%) | Draw | 1–0 | Leandro Godoy 26% |
| 2026-12-10 | ecl | L. Red v Midtjylland | 10% / 16% / 74% | Midtjylland 74% (57%–89%) ★ | Midtjylland by 3+ | 0–2 | Mileta Rajovic 26% |
| 2026-12-10 | ecl | Mjällby v Pafos | 38% / 28% / 34% | Mjällby 38% (20%–58%) | Draw | 1–0 | Jacob Bergström 25% |
| 2026-12-10 | ecl | Riga v Atalanta BC | 11% / 17% / 72% | Atalanta BC 72% (54%–88%) ★ | Atalanta BC by 3+ | 0–2 | Giacomo Raspadori 27% |
| 2026-12-10 | ecl | Freiburg v Panathinaikos | 62% / 20% / 18% | Freiburg 62% (47%–76%) ★ | Freiburg by 1 | 1–0 | Vincenzo Grifo 34% |
| 2026-12-10 | ecl | Sint-Truidense VV v Ajax | 35% / 22% / 43% | Ajax 43% (27%–61%) | Draw | 1–1 | Tolu Arokodare 24% |
| 2026-12-10 | ecl | Thun v KAA Gent | 37% / 23% / 40% | KAA Gent 40% (22%–63%) | Draw | 1–1 | Brighton Labeau 27% |
| 2026-12-10 | ecl | Trabzonspor v Jablonec | 48% / 26% / 26% | Trabzonspor 48% (29%–67%) | Draw | 1–0 | Mohamed Salah 31% |
| 2026-11-30 | pt.1 | Casa Pia v Sporting Clube | 18% / 23% / 59% | Sporting Clube 59% (47%–72%) | Sporting Clube by 1 | 0–1 | Pau Víctor 24% |
| 2026-11-30 | pt.1 | Sport Lisboa v Famalicão | 66% / 20% / 14% | Sport Lisboa 66% (54%–77%) ★ | Sport Lisboa by 1 | 1–0 | Jhon Durán 29% |
| 2026-12-02 | en.1 | Bournemouth v Brighton & | 40% / 24% / 36% | Bournemouth 40% (29%–53%) | Draw | 1–1 | Álvaro Rodríguez 26% |
| 2026-12-02 | en.1 | Villa v Everton | 49% / 26% / 25% | Villa 49% (37%–61%) | Draw | 1–0 | Nicolas Jackson 28% |
| 2026-12-02 | en.1 | Brentford v Arsenal | 21% / 25% / 54% | Arsenal 54% (42%–67%) | Arsenal by 1 | 0–1 | Viktor Gyökeres 32% |
| 2026-12-02 | en.1 | Chelsea v Crystal Palace | 54% / 22% / 25% | Chelsea 54% (41%–66%) | Chelsea by 1 | 1–1 | Jean-Philippe Mateta 18% |
| 2026-12-02 | en.1 | Coventry City v Ipswich Town | 40% / 25% / 36% | Coventry City 40% (21%–63%) | Draw | 1–1 | – |
| 2026-12-02 | en.1 | Hull City v Nottingham Forest | 35% / 27% / 39% | Nottingham Forest 39% (21%–61%) | Draw | 0–1 | – |
| 2026-12-02 | en.1 | Liverpool v Sunderland | 65% / 20% / 15% | Liverpool 65% (52%–77%) ★ | Liverpool by 1 | 1–0 | Dominik Szoboszlai 27% |
| 2026-12-02 | en.1 | Man City v Leeds United | 65% / 19% / 17% | Man City 65% (51%–77%) ★ | Man City by 1 | 2–0 | Erling Haaland 43% |
| 2026-12-02 | en.1 | Newcastle United v Man Utd | 46% / 22% / 32% | Newcastle United 46% (33%–60%) | Draw | 1–1 | Bruno Fernandes 30% |
| 2026-12-02 | en.1 | Tottenham Hotspur v Fulham | 43% / 24% / 32% | Tottenham Hotspur 43% (31%–56%) | Draw | 1–1 | – |
| 2026-12-04 | nl.1 | Telstar v Groningen | 38% / 24% / 38% | Groningen 38% (25%–54%) | Draw | 1–1 | – |
| 2026-12-05 | de.1 | Union Berlin v Hamburger | 45% / 24% / 31% | Union Berlin 45% (30%–60%) | Draw | 1–1 | – |
| 2026-12-05 | de.1 | Bayer Leverkusen v Borussia Mönchengladbach | 73% / 15% / 12% | Bayer Leverkusen 73% (61%–84%) ★ | Bayer Leverkusen by 3+ | 2–0 | Patrik Schick 44% |
| 2026-12-05 | de.1 | Eintracht Frankfurt v Werder Bremen | 55% / 20% / 26% | Eintracht Frankfurt 55% (40%–69%) | Eintracht Frankfurt by 1 | 2–1 | – |
| 2026-12-05 | de.1 | Augsburg v Köln | 52% / 22% / 27% | Augsburg 52% (37%–66%) | Augsburg by 1 | 1–1 | – |
| 2026-12-05 | de.1 | Bayern v Paderborn | 89% / 7% / 4% | Bayern 89% (76%–98%) ★ | Bayern by 3+ | 3–0 | Harry Kane 61% |
| 2026-12-05 | de.1 | Schalke v Dortmund | 17% / 20% / 63% | Dortmund 63% (42%–83%) | Dortmund by 1 | 0–1 | Serhou Guirassy 41% |
| 2026-12-05 | de.1 | Leipzig v FSV Mainz | 54% / 21% / 25% | Leipzig 54% (40%–67%) | Leipzig by 1 | 1–1 | Antonio Nusa 29% |
| 2026-12-05 | de.1 | Freiburg v Hoffenheim | 51% / 20% / 30% | Freiburg 51% (37%–65%) | Freiburg by 1 | 2–1 | Vincenzo Grifo 36% |
| 2026-12-05 | de.1 | Elversberg v Stuttgart | 31% / 20% / 49% | Stuttgart 49% (27%–75%) | Stuttgart by 1 | 1–2 | Ermedin Demirović 30% |
| 2026-12-05 | en.1 | Bournemouth v Hull City | 55% / 23% / 23% | Bournemouth 55% (35%–75%) | Bournemouth by 1 | 1–0 | Álvaro Rodríguez 30% |
| 2026-12-05 | en.1 | Villa v Crystal Palace | 55% / 23% / 22% | Villa 55% (43%–67%) | Villa by 1 | 1–0 | Nicolas Jackson 33% |
| 2026-12-05 | en.1 | Brentford v Man City | 29% / 22% / 49% | Man City 49% (36%–63%) | Draw | 1–1 | Erling Haaland 37% |
| 2026-12-05 | en.1 | Chelsea v Liverpool | 34% / 22% / 44% | Liverpool 44% (31%–58%) | Draw | 1–1 | Dominik Szoboszlai 24% |
| 2026-12-05 | en.1 | Everton v Fulham | 41% / 28% / 31% | Everton 41% (30%–54%) | Draw | 1–0 | – |
| 2026-12-05 | en.1 | Leeds United v Ipswich Town | 64% / 19% / 17% | Leeds United 64% (48%–80%) ★ | Leeds United by 1 | 1–0 | – |
| 2026-12-05 | en.1 | Man Utd v Coventry City | 71% / 17% / 12% | Man Utd 71% (52%–88%) ★ | Man Utd by 3+ | 2–0 | Bruno Fernandes 44% |
| 2026-12-05 | en.1 | Newcastle United v Sunderland | 57% / 22% / 21% | Newcastle United 57% (44%–71%) | Newcastle United by 1 | 1–0 | Timur Tutierov 13% |
| 2026-12-05 | en.1 | Nottingham Forest v Brighton & | 35% / 26% / 40% | Brighton & 40% (29%–53%) | Draw | 1–1 | Georginio Rutter 20% |
| 2026-12-05 | en.1 | Tottenham Hotspur v Arsenal | 18% / 23% / 60% | Arsenal 60% (48%–72%) | Arsenal by 1 | 0–1 | Viktor Gyökeres 35% |
| 2026-12-05 | fr.1 | Monaco v Angers SCO | 68% / 19% / 13% | Monaco 68% (56%–80%) ★ | Monaco by 1 | 1–0 | Folarin Balogun 34% |
| 2026-12-05 | fr.1 | ES Troyes v Olympique Lyonnais | 16% / 18% / 67% | Olympique Lyonnais 67% (45%–86%) | Olympique Lyonnais by 3+ | 0–2 | Corentin Tolisso 30% |
| 2026-12-05 | fr.1 | Lille v AJ Auxerre | 57% / 23% / 19% | Lille 57% (45%–70%) | Lille by 1 | 1–0 | Ayase Ueda 22% |
| 2026-12-05 | fr.1 | Olympique de v OGC Nice | 59% / 21% / 20% | Olympique de 59% (46%–72%) | Olympique de by 1 | 1–0 | Amine Gouiri 34% |
| 2026-12-05 | fr.1 | Paris v Le Mans | 56% / 20% / 24% | Paris 56% (34%–78%) | Paris by 1 | 1–1 | – |
| 2026-12-05 | fr.1 | Lens v Le Havre | 59% / 22% / 19% | Lens 59% (46%–72%) | Lens by 1 | 1–0 | Florian Thauvin 19% |
| 2026-12-05 | fr.1 | Strasbourg Alsace v Lorient | 54% / 21% / 25% | Strasbourg Alsace 54% (40%–69%) | Strasbourg Alsace by 1 | 2–1 | – |
| 2026-12-05 | fr.1 | Stade Rennais v Stade Brestois | 52% / 21% / 27% | Stade Rennais 52% (38%–66%) | Stade Rennais by 1 | 1–1 | Boulaye Dia 28% |
| 2026-12-05 | fr.1 | Toulouse v PSG | 15% / 17% / 68% | PSG 68% (55%–81%) ★ | PSG by 3+ | 0–2 | Ousmane Dembélé 36% |
| 2026-12-05 | nl.1 | AZ v PSV | 29% / 19% / 51% | PSV 51% (38%–66%) | PSV by 1 | 1–2 | Mexx Meerdink 29% |
| 2026-12-05 | nl.1 | Fortuna Sittard v PEC Zwolle | 51% / 22% / 28% | Fortuna Sittard 51% (37%–65%) | Fortuna Sittard by 1 | 1–1 | – |
| 2026-12-05 | nl.1 | Sparta Rotterdam v NEC | 30% / 21% / 49% | NEC 49% (35%–64%) | Draw | 1–1 | Bryan Linssen 38% |
| 2026-12-05 | nl.1 | Willem II v Feyenoord | 12% / 15% / 73% | Feyenoord 73% (58%–87%) ★ | Feyenoord by 3+ | 0–2 | Anis Hadj Moussa 27% |
| 2026-12-06 | es.1 | Athletic Club v Real Madrid | 24% / 23% / 53% | Real Madrid 53% (41%–67%) | Real Madrid by 1 | 0–1 | Kylian Mbappé 49% |
| 2026-12-06 | es.1 | CA Osasuna v Elche | 49% / 22% / 29% | CA Osasuna 49% (34%–64%) | Draw | 1–1 | – |
| 2026-12-06 | es.1 | Atlético v Betis | 59% / 21% / 20% | Atlético 59% (47%–70%) | Atlético by 1 | 1–0 | Julián Alvarez 41% |
| 2026-12-06 | es.1 | Deportivo Alavés v Espanyol de | 48% / 26% / 27% | Deportivo Alavés 48% (35%–61%) | Draw | 1–0 | – |
| 2026-12-06 | es.1 | Barça v Celta de | 80% / 11% / 8% | Barça 80% (70%–90%) ★ | Barça by 3+ | 3–0 | Anthony Gordon 54% |
| 2026-12-06 | es.1 | Getafe v Valencia | 40% / 30% / 30% | Getafe 40% (30%–51%) | Draw | 1–0 | Borja Mayoral 18% |
| 2026-12-06 | es.1 | Rayo Vallecano v Levante | 51% / 24% / 25% | Rayo Vallecano 51% (37%–66%) | Rayo Vallecano by 1 | 1–0 | – |
| 2026-12-06 | es.1 | Real Racing v Deportivo La | 40% / 20% / 40% | Deportivo La 40% (17%–70%) | Draw | 1–1 | – |
| 2026-12-06 | es.1 | Sevilla v Málaga | 62% / 22% / 16% | Sevilla 62% (44%–80%) | Sevilla by 1 | 1–0 | – |
| 2026-12-06 | es.1 | Villarreal v Real Sociedad | 54% / 20% / 26% | Villarreal 54% (41%–68%) | Villarreal by 1 | 2–1 | Tani Oluwaseyi 28% |
| 2026-12-06 | it.1 | Milan v Parma Calcio | 63% / 22% / 16% | Milan 63% (51%–75%) ★ | Milan by 1 | 1–0 | Alphadjo Cisse 36% |
| 2026-12-06 | it.1 | Monza v Como | 13% / 17% / 70% | Como 70% (55%–84%) ★ | Como by 3+ | 0–2 | Tasos Douvikas 42% |
| 2026-12-06 | it.1 | ACF Fiorentina v Cagliari Calcio | 48% / 24% / 28% | ACF Fiorentina 48% (35%–60%) | Draw | 1–0 | – |
| 2026-12-06 | it.1 | Bologna v Roma | 27% / 25% / 48% | Roma 48% (36%–62%) | Draw | 0–1 | Donyell Malen 31% |
| 2026-12-06 | it.1 | Frosinone Calcio v Inter | 14% / 16% / 70% | Inter 70% (53%–86%) ★ | Inter by 3+ | 0–2 | Lautaro Martínez 31% |
| 2026-12-06 | it.1 | Genoa CFC v Torino | 39% / 27% / 34% | Genoa CFC 39% (27%–52%) | Draw | 1–0 | – |
| 2026-12-06 | it.1 | Juventus v Udinese Calcio | 64% / 21% / 16% | Juventus 64% (51%–76%) ★ | Juventus by 1 | 1–0 | Nick Woltemade 30% |
| 2026-12-06 | it.1 | SS Lazio v Atalanta BC | 35% / 27% / 38% | Atalanta BC 38% (27%–51%) | Draw | 1–1 | Gianluca Scamacca 17% |
| 2026-12-06 | it.1 | Napoli v US Lecce | 66% / 21% / 13% | Napoli 66% (54%–78%) ★ | Napoli by 1 | 1–0 | Scott McTominay 27% |
| 2026-12-06 | it.1 | Venezia v US Sassuolo | 28% / 24% / 48% | US Sassuolo 48% (32%–66%) | Draw | 0–1 | – |
| 2026-12-06 | nl.1 | ADO Den v SBV Excelsior | 27% / 21% / 52% | SBV Excelsior 52% (32%–75%) | SBV Excelsior by 1 | 1–1 | – |
| 2026-12-06 | nl.1 | Ajax v Utrecht | 64% / 17% / 19% | Ajax 64% (51%–77%) ★ | Ajax by 3+ | 2–1 | Tolu Arokodare 33% |
| 2026-12-06 | nl.1 | Go Ahead v Twente '65 | 34% / 22% / 44% | Twente '65 44% (31%–58%) | Draw | 1–1 | Wout Weghorst 31% |
| 2026-12-06 | nl.1 | Heerenveen v Cambuur-Leeuwarden | 71% / 14% / 14% | Heerenveen 71% (50%–88%) ★ | Heerenveen by 3+ | 2–1 | – |
| 2026-12-06 | pt.1 | Nacional v Sport Lisboa | 11% / 16% / 73% | Sport Lisboa 73% (61%–85%) ★ | Sport Lisboa by 3+ | 0–2 | Jhon Durán 34% |
| 2026-12-06 | pt.1 | Santa Clara v Porto | 18% / 27% / 55% | Porto 55% (43%–68%) | Porto by 1 | 0–1 | Samu 22% |
| 2026-12-06 | pt.1 | Estrela da v Gil Vicente | 34% / 26% / 40% | Gil Vicente 40% (29%–55%) | Draw | 1–1 | – |
| 2026-12-06 | pt.1 | Alverca v Moreirense | 40% / 26% / 34% | Alverca 40% (27%–55%) | Draw | 1–1 | – |
| 2026-12-06 | pt.1 | Famalicão v Académico de | 55% / 24% / 21% | Famalicão 55% (36%–74%) | Famalicão by 1 | 1–0 | – |
| 2026-12-06 | pt.1 | GD Estoril v Vitória Guimarães | 40% / 24% / 36% | GD Estoril 40% (28%–54%) | Draw | 1–1 | – |
| 2026-12-06 | pt.1 | Rio Ave v Casa Pia | 43% / 26% / 31% | Rio Ave 43% (31%–56%) | Draw | 1–0 | – |
| 2026-12-06 | pt.1 | Sporting Clube v Arouca | 63% / 20% / 17% | Sporting Clube 63% (51%–75%) ★ | Sporting Clube by 1 | 1–0 | Pau Víctor 28% |
| 2026-12-06 | pt.1 | Sporting v CS Marítimo | 88% / 8% / 4% | Sporting 88% (75%–97%) ★ | Sporting by 3+ | 3–0 | Luis Suárez 61% |

### UEFA club-competition scenarios (5,000 minute-by-minute simulations each)

| Match | First goal H / none / A | Favourite wins after conceding first | Favourite trails / trails by 2 | Favourite drops a lead | Likeliest HT/FT | Late winner (level at 75') | Goal in each 15' block |
|---|---|---|---|---|---|---|---|
| AEK Athen v Galatasaray | 46% / 4% / 50% | Galatasaray: 18% | 54% / 24% | 18% | A/A 26%, H/H 20% | 11% | 37% 40% 41% 41% 45% 50% |
| Roma v Sporting | 54% / 3% / 43% | Roma: 20% | 52% / 21% | 18% | H/H 29%, A/A 18% | 12% | 39% 42% 43% 44% 48% 52% |
| Villa v PSG | 48% / 3% / 48% | Villa: 16% | 59% / 28% | 20% | A/A 23%, H/H 23% | 12% | 39% 42% 43% 43% 48% 52% |
| Barça v Man City | 55% / 1% / 44% | Barça: 26% | 57% / 27% | 22% | H/H 30%, A/A 19% | 12% | 47% 50% 52% 52% 57% 61% |
| Bayern v Slavia | 85% / 1% / 14% | Bayern: 69% | 16% / 3% | 4% | H/H 75%, D/H 14% | 5% | 51% 54% 55% 56% 61% 65% |
| Man Utd v Leipzig | 61% / 3% / 36% | Man Utd: 30% | 44% / 15% | 16% | H/H 38%, D/H 16% | 11% | 41% 44% 45% 45% 50% 54% |
| Napoli v Brugge | 51% / 3% / 46% | Napoli: 18% | 56% / 25% | 19% | H/H 26%, A/A 21% | 12% | 39% 43% 43% 44% 48% 52% |
| Viking v Feyenoord | 55% / 2% / 43% | Viking: 26% | 55% / 25% | 20% | H/H 31%, A/A 19% | 12% | 45% 48% 49% 50% 55% 59% |
| Villarreal v Sabah | 75% / 1% / 24% | Villarreal: 54% | 30% / 8% | 10% | H/H 61%, D/H 15% | 8% | 50% 53% 54% 55% 60% 65% |
| Arsenal v Real Madrid | 64% / 5% / 31% | Arsenal: 27% | 36% / 11% | 13% | H/H 39%, D/H 19% | 10% | 35% 38% 39% 40% 44% 48% |
| Dortmund v Inter | 52% / 3% / 46% | Dortmund: 18% | 56% / 25% | 19% | H/H 26%, A/A 21% | 12% | 40% 43% 44% 44% 48% 53% |
| LASK v Fenerbahçe | 36% / 4% / 61% | Fenerbahçe: 27% | 42% / 15% | 15% | A/A 38%, D/A 17% | 11% | 38% 41% 42% 42% 46% 51% |
| Liverpool v Porto | 64% / 4% / 31% | Liverpool: 30% | 37% / 11% | 14% | H/H 39%, D/H 19% | 11% | 36% 39% 40% 40% 45% 49% |
| PSV v Atlético | 50% / 2% / 49% | PSV: 18% | 62% / 31% | 22% | H/H 24%, A/A 24% | 13% | 43% 47% 48% 48% 53% 57% |
| Lens v Bodø/Glimt | 51% / 3% / 46% | Lens: 17% | 56% / 26% | 19% | H/H 26%, A/A 21% | 12% | 40% 43% 44% 44% 48% 53% |
| Betis v Como | 51% / 3% / 46% | Betis: 18% | 56% / 26% | 20% | H/H 26%, A/A 21% | 12% | 40% 43% 44% 45% 49% 53% |
| ŠK Slovan v Shakhtar Donetsk | 35% / 5% / 60% | Shakhtar Donetsk: 25% | 41% / 14% | 13% | A/A 37%, D/A 17% | 11% | 35% 38% 39% 39% 44% 48% |
| Stuttgart v Lille | 57% / 5% / 38% | Stuttgart: 21% | 45% / 16% | 16% | H/H 31%, D/H 17% | 11% | 35% 38% 39% 39% 44% 48% |
| Milan v Sunderland | 56% / 8% / 36% | Milan: 16% | 41% / 13% | 14% | H/H 29%, D/D 17% | 11% | 30% 32% 32% 34% 37% 41% |
| Bournemouth v Viktoria Plzeň | 68% / 8% / 24% | Bournemouth: 24% | 27% / 6% | 10% | H/H 42%, D/H 21% | 10% | 30% 33% 33% 34% 38% 41% |
| Ararat-Armenia v NEC | 32% / 4% / 64% | NEC: 29% | 37% / 12% | 13% | A/A 41%, D/A 18% | 11% | 36% 40% 40% 41% 45% 49% |
| AZ v Sturm Graz | 58% / 7% / 36% | AZ: 19% | 41% / 13% | 14% | H/H 32%, D/H 18% | 11% | 32% 35% 35% 36% 40% 43% |
| Bayer Leverkusen v Beşiktaş | 71% / 5% / 25% | Bayer Leverkusen: 36% | 28% / 6% | 10% | H/H 47%, D/H 21% | 10% | 36% 39% 39% 39% 44% 48% |
| Celje v Olympiakos SFP | 32% / 6% / 62% | Olympiakos SFP: 27% | 37% / 11% | 12% | A/A 38%, D/A 19% | 11% | 34% 37% 37% 38% 42% 46% |
| Red Bull v Sparta Praha | 57% / 4% / 39% | Red Bull: 22% | 47% / 17% | 16% | H/H 33%, D/H 16% | 12% | 37% 41% 41% 42% 46% 50% |
| H. Beer-Sheva v Juventus | 23% / 9% / 68% | Juventus: 30% | 25% / 5% | 9% | A/A 44%, D/A 22% | 9% | 29% 32% 32% 33% 37% 40% |
| Jagiellonia v Crystal Palace | 36% / 10% / 55% | Crystal Palace: 16% | 40% / 13% | 13% | A/A 30%, D/A 17% | 11% | 29% 31% 31% 33% 36% 40% |
| Lech Poznań v Ferencváros | 49% / 4% / 48% | Lech Poznań: 15% | 58% / 27% | 19% | H/H 23%, A/A 23% | 12% | 38% 41% 42% 42% 46% 51% |
| Levski Sofia v Lillestrøm | 49% / 18% / 33% | Levski Sofia: 10% | 36% / 10% | 10% | D/D 25%, H/H 24% | 11% | 22% 24% 24% 26% 28% 31% |
| Olympique de v Celta de | 56% / 5% / 39% | Olympique de: 20% | 46% / 17% | 16% | H/H 31%, D/H 16% | 11% | 35% 38% 39% 39% 43% 47% |
| Olympique Lyonnais v Royale Union | 47% / 8% / 45% | Olympique Lyonnais: 11% | 52% / 22% | 16% | H/H 22%, A/A 21% | 11% | 31% 34% 34% 35% 39% 42% |
| Omonia v Celtic | 52% / 5% / 43% | Omonia: 16% | 51% / 21% | 17% | H/H 26%, A/A 19% | 12% | 34% 38% 38% 38% 43% 47% |
| RSC Anderlecht v Hoffenheim | 59% / 5% / 36% | RSC Anderlecht: 23% | 43% / 14% | 15% | H/H 34%, D/H 17% | 11% | 35% 39% 39% 39% 43% 48% |
| Sport Lisboa v OFI Heraklion | 80% / 2% / 18% | Sport Lisboa: 56% | 21% / 4% | 7% | H/H 63%, D/H 18% | 8% | 44% 47% 48% 49% 54% 58% |
| Stade Rennais v Dinamo Zagreb | 62% / 4% / 34% | Stade Rennais: 28% | 41% / 14% | 14% | H/H 37%, D/H 18% | 11% | 38% 41% 42% 42% 47% 51% |
| Aarhus v Twente '65 | 46% / 7% / 48% | Twente '65: 14% | 53% / 23% | 16% | A/A 23%, H/H 21% | 11% | 32% 35% 36% 36% 41% 44% |
| Brann v Sporting Clube | 45% / 8% / 47% | Sporting Clube: 13% | 51% / 22% | 16% | A/A 23%, H/H 20% | 11% | 31% 33% 34% 35% 39% 42% |
| Brighton & v Monaco | 65% / 5% / 30% | Brighton &: 30% | 35% / 10% | 13% | H/H 40%, D/H 19% | 10% | 36% 39% 39% 40% 44% 48% |
| Copenhagen v Lugano | 65% / 5% / 31% | Copenhagen: 29% | 36% / 10% | 13% | H/H 40%, D/H 19% | 10% | 36% 39% 40% 40% 44% 49% |
| Egnatia v Kauno Žalgiris | 69% / 6% / 25% | Egnatia: 30% | 29% / 7% | 11% | H/H 44%, D/H 21% | 10% | 34% 37% 37% 38% 42% 46% |
| Getafe v Inter Escaldes | 77% / 4% / 19% | Getafe: 42% | 22% / 4% | 7% | H/H 54%, D/H 21% | 8% | 37% 40% 41% 41% 45% 49% |
| Hajduk Split v Nordsjælland | 34% / 9% / 57% | Nordsjælland: 19% | 38% / 12% | 13% | A/A 32%, D/A 18% | 11% | 29% 32% 32% 34% 37% 40% |
| Heart of v Borac | 62% / 7% / 31% | Heart of: 22% | 36% / 11% | 12% | H/H 37%, D/H 19% | 10% | 32% 35% 36% 36% 40% 44% |
| Iberia Tbilisi v Crvena Zvezda | 25% / 8% / 68% | Crvena Zvezda: 30% | 28% / 6% | 10% | A/A 44%, D/A 21% | 10% | 32% 34% 34% 36% 40% 43% |
| Kairat Almaty v Univ. Craiova | 46% / 12% / 43% | Kairat Almaty: 9% | 48% / 18% | 13% | H/H 21%, D/D 19% | 11% | 27% 29% 29% 31% 34% 37% |
| KuPS Kuopio v CSKA Sofia | 44% / 13% / 44% | KuPS Kuopio: 8% | 48% / 19% | 13% | D/D 20%, A/A 20% | 12% | 25% 28% 28% 30% 32% 36% |
| L. Red v Midtjylland | 22% / 6% / 73% | Midtjylland: 38% | 24% / 5% | 8% | A/A 50%, D/A 21% | 9% | 34% 37% 37% 38% 43% 46% |
| Mjällby v Pafos | 45% / 12% / 43% | Mjällby: 9% | 48% / 18% | 14% | H/H 21%, D/D 20% | 11% | 27% 29% 29% 30% 34% 37% |
| Riga v Atalanta BC | 23% / 6% / 72% | Atalanta BC: 36% | 26% / 6% | 9% | A/A 49%, D/A 21% | 9% | 34% 37% 37% 38% 43% 46% |
| Freiburg v Panathinaikos | 64% / 5% / 31% | Freiburg: 26% | 35% / 10% | 13% | H/H 39%, D/H 19% | 10% | 34% 37% 38% 38% 42% 46% |
| Sint-Truidense VV v Ajax | 46% / 4% / 50% | Ajax: 18% | 55% / 24% | 18% | A/A 25%, H/H 20% | 12% | 36% 40% 41% 41% 45% 49% |
| Thun v KAA Gent | 46% / 6% / 48% | KAA Gent: 15% | 54% / 23% | 17% | A/A 23%, H/H 22% | 11% | 34% 37% 37% 38% 42% 46% |
| Trabzonspor v Jablonec | 54% / 10% / 36% | Trabzonspor: 14% | 41% / 13% | 13% | H/H 28%, D/D 18% | 11% | 28% 30% 30% 32% 35% 39% |

★ = high-probability pick (≥60% and the low end of its range ≥45%).

## League offsets (shared by every club from the country in cross-border games)

| Country | Offset | ± |
|---|---|---|
| ENG | +0.49 | 0.05 |
| ESP | +0.32 | 0.05 |
| GER | +0.28 | 0.05 |
| FRA | +0.24 | 0.05 |
| ITA | +0.24 | 0.05 |
| BEL | +0.19 | 0.06 |
| TUR | +0.10 | 0.06 |
| DEN | +0.08 | 0.06 |
| GRE | +0.08 | 0.06 |
| POR | +0.06 | 0.06 |
| NOR | +0.04 | 0.06 |
| NED | +0.01 | 0.05 |

## Strongest clubs (expected goal difference per game vs a zero-rated side)

| Club | Strength | ± |
|---|---|---|
| FC Barcelona | +3.21 | 0.11 |
| FC Bayern München | +3.20 | 0.12 |
| Manchester City FC | +2.67 | 0.12 |
| Real Madrid CF | +2.63 | 0.12 |
| Paris Saint-Germain FC | +2.62 | 0.12 |
| Arsenal FC | +2.50 | 0.12 |
| Liverpool FC | +2.35 | 0.12 |
| FC Internazionale Milano | +2.28 | 0.12 |
| Newcastle United FC | +1.92 | 0.12 |
| Chelsea FC | +1.90 | 0.12 |
| Aston Villa FC | +1.87 | 0.12 |
| Brighton & Hove Albion FC | +1.86 | 0.12 |
| Club Atlético de Madrid | +1.86 | 0.12 |
| Sporting Clube de Portugal | +1.82 | 0.12 |
| Manchester United FC | +1.81 | 0.12 |
| Borussia Dortmund | +1.79 | 0.12 |
| AFC Bournemouth | +1.75 | 0.12 |
| Sport Lisboa e Benfica | +1.74 | 0.12 |
| Brentford FC | +1.73 | 0.12 |
| Bayer 04 Leverkusen | +1.70 | 0.12 |
