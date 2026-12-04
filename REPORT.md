# Model report

Generated 2026-12-04. Ratings include results up to 2026-12-03. Parameter set v3 (tuned 2026-10-21).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 38 files, 1756 league results this season, UEFA player stats 2026-27: 2044 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 361 matches: model log loss 0.972, market 0.955 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 511; log loss 0.973 (1.099 = guessing); most-likely outcome right 56%
- High-probability picks: 142, won 71% (they average 71% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.970 over 510 games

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
| 0–20% | 15% | 16% | 331 |
| 20–40% | 27% | 26% | 741 |
| 40–60% | 49% | 51% | 302 |
| 60–80% | 68% | 68% | 136 |
| 80–100% | 86% | 74% | 23 |

## Walk-forward backtest (all history)

all 14969 matches log loss 0.993, accuracy 52%; Champions League 489 matches log loss 0.877, accuracy 61%

## Learning

- Last tuning check 2026-10-21: tuned — re-tune requested (new data sources)
- Settings: drift 0.00002/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0.25, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-02 St. Johnstone v St. Mirren (sco.1): Close call: the pick St. Johnstone had only 42%; 1-4 was priced at 33%. Ratings moved: St. Johnstone attack -0.003, defence -0.026; St. Mirren attack +0.023, defence +0.002.
- 2026-12-02 Falkirk v Motherwell (sco.1): Drawn 1-1; the model gave the draw 24% and leaned Falkirk (39%). Ratings moved: Falkirk attack -0.011, defence -0.003; Motherwell attack +0.002, defence +0.006.
- 2026-12-02 Tottenham Hotspur v Fulham (en.1): Drawn 1-1; the model gave the draw 24% and leaned Tottenham Hotspur (43%). Ratings moved: Tottenham Hotspur attack -0.008, defence +0.002; Fulham attack -0.003, defence +0.009.
- 2026-12-02 Hull City v Nottingham Forest (en.1): Drawn 1-1; the model gave the draw 27% and leaned Nottingham Forest (39%). Ratings moved: Hull City attack +0.005, defence +0.006; Nottingham Forest attack -0.006, defence -0.004.
- 2026-12-02 Brentford v Arsenal (en.1): Drawn 1-1; the model gave the draw 24% and leaned Arsenal (55%). Ratings moved: Brentford attack +0.004, defence -0.005; Arsenal attack +0.004, defence -0.004.
- 2026-12-02 Bournemouth v Brighton & (en.1): Drawn 0-0; the model gave the draw 24% and leaned Bournemouth (40%). Ratings moved: Bournemouth attack -0.008, defence +0.008; Brighton & attack -0.007, defence +0.009.
- 2026-12-01 Reading v Doncaster Rovers (en.3): Upset: Reading were 64% to win (high-probability pick); Doncaster Rovers won 1-2, an outcome priced at 17%. Ratings moved: Reading attack -0.013, defence -0.006; Doncaster Rovers attack +0.010, defence +0.015.
- 2026-12-01 Plymouth Argyle v Bromley (en.3): Drawn 2-2; the model gave the draw 14% and leaned Plymouth Argyle (75%). Ratings moved: Plymouth Argyle attack -0.012, defence -0.011; Bromley attack +0.034, defence +0.020.
- 2026-12-01 Notts County v Wimbledon (en.3): Drawn 1-1; the model gave the draw 27% and leaned Notts County (45%). Ratings moved: Notts County attack -0.010, defence +0.006; Wimbledon attack -0.003, defence +0.003.
- 2026-12-01 Cambridge United v Leicester City (en.3): Close call: the pick Leicester City had only 55%; 3-0 was priced at 22%. Ratings moved: Cambridge United attack +0.028, defence +0.015; Leicester City attack -0.010, defence -0.020.
- 2026-12-01 Burton Albion v Wigan Athletic (en.3): Drawn 1-1; the model gave the draw 28% and leaned Burton Albion (38%). Ratings moved: Burton Albion attack +0.002, defence +0.005; Wigan Athletic attack -0.006, defence -0.002.
- 2026-12-01 Bradford City v Milton Keynes (en.3): Drawn 1-1; the model gave the draw 24% and leaned Bradford City (49%). Ratings moved: Bradford City attack -0.011, defence -0.000; Milton Keynes attack +0.001, defence +0.018.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-08 | cl | AEK Athen v Galatasaray | 40% / 22% / 38% | AEK Athen 40% (26%–55%) | Draw | 1–1 | Victor Osimhen 26% |
| 2026-12-08 | cl | Roma v Sporting | 51% / 20% / 29% | Roma 51% (36%–66%) | Roma by 1 | 2–1 | Donyell Malen 34% |
| 2026-12-08 | cl | Villa v PSG | 40% / 21% / 40% | Villa 40% (26%–54%) | Draw | 1–1 | Ousmane Dembélé 27% |
| 2026-12-08 | cl | Barça v Man City | 52% / 18% / 30% | Barça 52% (36%–67%) | Barça by 1 | 2–1 | Anthony Gordon 38% |
| 2026-12-08 | cl | Bayern v Slavia | 91% / 6% / 3% | Bayern 91% (82%–97%) ★ | Bayern by 3+ | 4–0 | Harry Kane 58% |
| 2026-12-08 | cl | Man Utd v Leipzig | 56% / 19% / 26% | Man Utd 56% (41%–71%) | Man Utd by 1 | 2–1 | Bruno Fernandes 37% |
| 2026-12-08 | cl | Napoli v Brugge | 45% / 20% / 35% | Napoli 45% (30%–61%) | Draw | 2–1 | Nicolò Tresoldi 35% |
| 2026-12-08 | cl | Viking v Feyenoord | 51% / 18% / 31% | Viking 51% (31%–73%) | Viking by 1 | 2–1 | Peter Christiansen 26% |
| 2026-12-08 | cl | Villarreal v Sabah | 82% / 10% / 8% | Villarreal 82% (68%–94%) ★ | Villarreal by 3+ | 3–1 | Tani Oluwaseyi 28% |
| 2026-12-09 | cl | Arsenal v Real Madrid | 60% / 20% / 19% | Arsenal 60% (47%–73%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 32% |
| 2026-12-09 | cl | Dortmund v Inter | 40% / 21% / 39% | Dortmund 40% (26%–55%) | Draw | 1–1 | Serhou Guirassy 33% |
| 2026-12-09 | cl | LASK v Fenerbahçe | 30% / 20% / 50% | Fenerbahçe 50% (34%–67%) | Fenerbahçe by 1 | 1–2 | Kerem Aktürkoğlu 30% |
| 2026-12-09 | cl | Liverpool v Porto | 64% / 19% / 17% | Liverpool 64% (51%–77%) ★ | Liverpool by 1 | 2–1 | Dominik Szoboszlai 27% |
| 2026-12-09 | cl | PSV v Atlético | 39% / 20% / 41% | Atlético 41% (27%–57%) | Draw | 1–2 | Julián Alvarez 35% |
| 2026-12-09 | cl | Lens v Bodø/Glimt | 44% / 21% / 35% | Lens 44% (28%–61%) | Draw | 1–1 | Sondre Brunstad Fet 23% |
| 2026-12-09 | cl | Betis v Como | 41% / 21% / 38% | Betis 41% (27%–56%) | Draw | 1–1 | Tasos Douvikas 34% |
| 2026-12-09 | cl | ŠK Slovan v Shakhtar Donetsk | 23% / 21% / 56% | Shakhtar Donetsk 56% (38%–76%) | Shakhtar Donetsk by 1 | 0–1 | Pedrinho 19% |
| 2026-12-09 | cl | Stuttgart v Lille | 52% / 22% / 26% | Stuttgart 52% (39%–66%) | Stuttgart by 1 | 1–1 | Ermedin Demirović 20% |
| 2026-12-10 | el | Milan v Sunderland | 51% / 24% / 24% | Milan 51% (39%–64%) | Milan by 1 | 1–0 | Alphadjo Cisse 24% |
| 2026-12-10 | el | Bournemouth v Viktoria Plzeň | 69% / 19% / 12% | Bournemouth 69% (54%–82%) ★ | Bournemouth by 1 | 1–0 | Álvaro Rodríguez 31% |
| 2026-12-10 | el | Ararat-Armenia v NEC | 19% / 19% / 63% | NEC 63% (43%–81%) | NEC by 1 | 0–1 | Bryan Linssen 42% |
| 2026-12-10 | el | AZ v Sturm Graz | 57% / 22% / 22% | AZ 57% (43%–70%) | AZ by 1 | 1–0 | Mexx Meerdink 32% |
| 2026-12-10 | el | Bayer Leverkusen v Beşiktaş | 71% / 17% / 12% | Bayer Leverkusen 71% (59%–83%) ★ | Bayer Leverkusen by 3+ | 2–0 | Patrik Schick 37% |
| 2026-12-10 | el | Celje v Olympiakos SFP | 20% / 22% / 58% | Olympiakos SFP 58% (42%–75%) | Olympiakos SFP by 1 | 0–1 | Svit Sešlar 23% |
| 2026-12-10 | el | Red Bull v Sparta Praha | 54% / 20% / 26% | Red Bull 54% (37%–71%) | Red Bull by 1 | 2–1 | Bartosz Mazurek 23% |
| 2026-12-10 | el | H. Beer-Sheva v Juventus | 12% / 20% / 67% | Juventus 67% (49%–84%) ★ | Juventus by 1 | 0–1 | Nick Woltemade 30% |
| 2026-12-10 | el | Jagiellonia v Crystal Palace | 26% / 25% / 49% | Crystal Palace 49% (34%–67%) | Draw | 0–1 | Jean-Philippe Mateta 22% |
| 2026-12-10 | el | Lech Poznań v Ferencváros | 39% / 21% / 40% | Ferencváros 40% (22%–61%) | Draw | 1–1 | Kristoffer Zachariassen 34% |
| 2026-12-10 | el | Levski Sofia v Lillestrøm | 44% / 31% / 25% | Levski Sofia 44% (25%–66%) | Draw | 1–0 | Reinaldo 26% |
| 2026-12-10 | el | Olympique de v Celta de | 51% / 22% / 28% | Olympique de 51% (37%–64%) | Olympique de by 1 | 1–1 | Amine Gouiri 29% |
| 2026-12-10 | el | Olympique Lyonnais v Royale Union | 39% / 25% / 36% | Olympique Lyonnais 39% (27%–51%) | Draw | 1–1 | Guilherme Smith 18% |
| 2026-12-10 | el | Omonia v Celtic | 43% / 23% / 34% | Omonia 43% (27%–60%) | Draw | 1–1 | Camilo Durán 27% |
| 2026-12-10 | el | RSC Anderlecht v Hoffenheim | 47% / 22% / 30% | RSC Anderlecht 47% (34%–62%) | Draw | 1–1 | Mihajlo Cvetković 29% |
| 2026-12-10 | el | Sport Lisboa v OFI Heraklion | 87% / 8% / 4% | Sport Lisboa 87% (78%–95%) ★ | Sport Lisboa by 3+ | 3–0 | Jhon Durán 43% |
| 2026-12-10 | el | Stade Rennais v Dinamo Zagreb | 61% / 18% / 21% | Stade Rennais 61% (44%–77%) | Stade Rennais by 3+ | 2–1 | Dion Beljo 39% |
| 2026-12-10 | ecl | Aarhus v Twente '65 | 34% / 24% / 42% | Twente '65 42% (24%–63%) | Draw | 1–1 | Wout Weghorst 28% |
| 2026-12-10 | ecl | Brann v Sporting Clube | 35% / 25% / 40% | Sporting Clube 40% (25%–58%) | Draw | 1–1 | Niklas Castro 31% |
| 2026-12-10 | ecl | Brighton & v Monaco | 66% / 19% / 16% | Brighton & 66% (53%–78%) ★ | Brighton & by 1 | 2–0 | Georginio Rutter 27% |
| 2026-12-10 | ecl | Copenhagen v Lugano | 64% / 19% / 18% | Copenhagen 64% (45%–82%) | Copenhagen by 1 | 1–0 | Mohamed Elyounoussi 31% |
| 2026-12-10 | ecl | Egnatia v Kauno Žalgiris | 68% / 18% / 14% | Egnatia 68% (47%–87%) ★ | Egnatia by 3+ | 1–0 | Ildi Gruda 40% |
| 2026-12-10 | ecl | Getafe v Inter Escaldes | 78% / 14% / 8% | Getafe 78% (63%–91%) ★ | Getafe by 3+ | 2–0 | Borja Mayoral 37% |
| 2026-12-10 | ecl | Hajduk Split v Nordsjælland | 23% / 24% / 53% | Nordsjælland 53% (33%–77%) | Nordsjælland by 1 | 0–1 | Ibrahim Adel 27% |
| 2026-12-10 | ecl | Heart of v Borac | 61% / 20% / 19% | Heart of 61% (43%–78%) | Heart of by 1 | 1–0 | Sabah Kerjota 21% |
| 2026-12-10 | ecl | Iberia Tbilisi v Crvena Zvezda | 13% / 19% / 67% | Crvena Zvezda 67% (47%–86%) ★ | Crvena Zvezda by 1 | 0–1 | Vasilije Kostov 23% |
| 2026-12-10 | ecl | Kairat Almaty v Univ. Craiova | 38% / 28% / 35% | Kairat Almaty 38% (21%–57%) | Draw | 1–0 | Marc Gual 32% |
| 2026-12-10 | ecl | KuPS Kuopio v CSKA Sofia | 36% / 28% / 35% | KuPS Kuopio 36% (19%–55%) | Draw | 1–0 | Leandro Godoy 26% |
| 2026-12-10 | ecl | L. Red v Midtjylland | 10% / 16% / 74% | Midtjylland 74% (57%–89%) ★ | Midtjylland by 3+ | 0–2 | Mileta Rajovic 26% |
| 2026-12-10 | ecl | Mjällby v Pafos | 38% / 28% / 35% | Mjällby 38% (20%–58%) | Draw | 1–0 | Jacob Bergström 25% |
| 2026-12-10 | ecl | Riga v Atalanta BC | 12% / 16% / 72% | Atalanta BC 72% (54%–88%) ★ | Atalanta BC by 3+ | 0–2 | Giacomo Raspadori 28% |
| 2026-12-10 | ecl | Freiburg v Panathinaikos | 56% / 22% / 22% | Freiburg 56% (43%–70%) | Freiburg by 1 | 1–0 | Vincenzo Grifo 31% |
| 2026-12-10 | ecl | Sint-Truidense VV v Ajax | 38% / 22% / 40% | Ajax 40% (27%–55%) | Draw | 1–1 | Tolu Arokodare 23% |
| 2026-12-10 | ecl | Thun v KAA Gent | 33% / 24% / 44% | KAA Gent 44% (25%–65%) | Draw | 1–1 | Brighton Labeau 24% |
| 2026-12-10 | ecl | Trabzonspor v Jablonec | 50% / 24% / 26% | Trabzonspor 50% (32%–70%) | Draw | 1–0 | Mohamed Salah 34% |
| 2026-12-04 | de.1 | Bayern v Paderborn | 89% / 7% / 4% | Bayern 89% (78%–97%) ★ | Bayern by 3+ | 3–0 | Harry Kane 64% |
| 2026-12-04 | en.2 | Sheffield United v West Ham | 33% / 24% / 44% | West Ham 44% (32%–57%) | Draw | 1–1 | – |
| 2026-12-04 | es.1 | Deportivo Alavés v Espanyol de | 47% / 26% / 27% | Deportivo Alavés 47% (35%–59%) | Draw | 1–0 | – |
| 2026-12-04 | fr.1 | Toulouse v PSG | 16% / 18% / 66% | PSG 66% (54%–79%) ★ | PSG by 3+ | 0–2 | Ousmane Dembélé 35% |
| 2026-12-04 | it.1 | Bologna v Roma | 27% / 23% / 50% | Roma 50% (38%–63%) | Draw | 1–1 | Donyell Malen 34% |
| 2026-12-04 | nl.1 | Telstar v Groningen | 39% / 22% / 39% | Telstar 39% (26%–54%) | Draw | 1–1 | – |
| 2026-12-04 | pt.1 | Sporting v CS Marítimo | 88% / 8% / 4% | Sporting 88% (77%–96%) ★ | Sporting by 3+ | 3–0 | Luis Suárez 60% |
| 2026-12-04 | tr.1 | Galatasaray v Çaykur Rizespor | 76% / 14% / 10% | Galatasaray 76% (65%–86%) ★ | Galatasaray by 3+ | 2–0 | Victor Osimhen 42% |
| 2026-12-05 | de.1 | Union Berlin v Hamburger | 41% / 25% / 33% | Union Berlin 41% (28%–54%) | Draw | 1–1 | – |
| 2026-12-05 | de.1 | Bayer Leverkusen v Borussia Mönchengladbach | 72% / 15% / 13% | Bayer Leverkusen 72% (60%–83%) ★ | Bayer Leverkusen by 3+ | 2–0 | Patrik Schick 43% |
| 2026-12-05 | de.1 | Eintracht Frankfurt v Werder Bremen | 52% / 20% / 28% | Eintracht Frankfurt 52% (39%–66%) | Eintracht Frankfurt by 1 | 2–1 | – |
| 2026-12-05 | de.1 | Augsburg v Köln | 49% / 22% / 29% | Augsburg 49% (36%–63%) | Augsburg by 1 | 1–1 | – |
| 2026-12-05 | de.1 | Leipzig v FSV Mainz | 61% / 19% / 20% | Leipzig 61% (48%–73%) ★ | Leipzig by 1 | 2–1 | Antonio Nusa 31% |
| 2026-12-05 | de.1 | Freiburg v Hoffenheim | 51% / 20% / 28% | Freiburg 51% (38%–64%) | Freiburg by 1 | 2–1 | Vincenzo Grifo 35% |
| 2026-12-05 | en.1 | Bournemouth v Hull City | 68% / 18% / 15% | Bournemouth 68% (56%–79%) ★ | Bournemouth by 3+ | 2–0 | Álvaro Rodríguez 38% |
| 2026-12-05 | en.1 | Villa v Crystal Palace | 58% / 22% / 21% | Villa 58% (46%–69%) | Villa by 1 | 1–0 | Nicolas Jackson 35% |
| 2026-12-05 | en.1 | Brentford v Man City | 31% / 22% / 47% | Man City 47% (34%–60%) | Draw | 1–1 | Erling Haaland 36% |
| 2026-12-05 | en.1 | Chelsea v Liverpool | 33% / 22% / 45% | Liverpool 45% (33%–59%) | Draw | 1–1 | Dominik Szoboszlai 24% |
| 2026-12-05 | en.1 | Leeds United v Ipswich Town | 62% / 20% / 19% | Leeds United 62% (49%–74%) ★ | Leeds United by 1 | 2–1 | – |
| 2026-12-05 | en.1 | Man Utd v Coventry City | 55% / 20% / 25% | Man Utd 55% (42%–68%) | Man Utd by 1 | 2–1 | Bruno Fernandes 41% |
| 2026-12-05 | en.1 | Nottingham Forest v Brighton & | 36% / 26% / 38% | Brighton & 38% (28%–51%) | Draw | 1–1 | Georginio Rutter 20% |
| 2026-12-05 | en.2 | Bolton Wanderers v Blackburn Rovers | 35% / 23% / 42% | Blackburn Rovers 42% (26%–59%) | Draw | 1–1 | – |
| 2026-12-05 | en.2 | Bristol City v Swansea City | 42% / 25% / 33% | Bristol City 42% (31%–54%) | Draw | 1–1 | – |
| 2026-12-05 | en.2 | Cardiff City v Lincoln City | 60% / 20% / 20% | Cardiff City 60% (42%–77%) | Cardiff City by 1 | 1–0 | – |
| 2026-12-05 | en.2 | Charlton Athletic v Birmingham City | 30% / 26% / 44% | Birmingham City 44% (32%–57%) | Draw | 0–1 | – |
| 2026-12-05 | en.2 | Middlesbrough v Derby County | 62% / 20% / 18% | Middlesbrough 62% (50%–74%) ★ | Middlesbrough by 1 | 1–0 | – |
| 2026-12-05 | en.2 | Norwich City v Wrexham | 53% / 22% / 26% | Norwich City 53% (40%–65%) | Norwich City by 1 | 1–1 | – |
| 2026-12-05 | en.2 | Portsmouth v West Bromwich | 36% / 26% / 38% | West Bromwich 38% (28%–51%) | Draw | 1–1 | – |
| 2026-12-05 | en.2 | Stoke City v Queens Park | 41% / 26% / 33% | Stoke City 41% (30%–53%) | Draw | 1–1 | – |
| 2026-12-05 | en.2 | Watford v Millwall | 34% / 26% / 40% | Millwall 40% (30%–53%) | Draw | 1–1 | – |
| 2026-12-05 | en.2 | Wolverhampton Wanderers v Southampton | 45% / 24% / 31% | Wolverhampton Wanderers 45% (34%–57%) | Draw | 1–1 | – |
| 2026-12-05 | en.3 | Peterborough United v Oxford United | 30% / 22% / 48% | Oxford United 48% (36%–62%) | Draw | 1–1 | – |
| 2026-12-05 | es.1 | Barça v Celta de | 81% / 11% / 8% | Barça 81% (71%–89%) ★ | Barça by 3+ | 3–0 | Anthony Gordon 54% |
| 2026-12-05 | es.1 | Rayo Vallecano v Levante | 51% / 24% / 25% | Rayo Vallecano 51% (39%–64%) | Rayo Vallecano by 1 | 1–0 | – |
| 2026-12-05 | es.1 | Real Racing v Deportivo La | 46% / 21% / 33% | Real Racing 46% (24%–69%) | Draw | 1–1 | – |
| 2026-12-05 | es.1 | Villarreal v Real Sociedad | 57% / 19% / 24% | Villarreal 57% (44%–69%) | Villarreal by 1 | 2–1 | Tani Oluwaseyi 29% |
| 2026-12-05 | fr.1 | Monaco v Angers SCO | 71% / 17% / 12% | Monaco 71% (59%–82%) ★ | Monaco by 3+ | 2–0 | Folarin Balogun 37% |
| 2026-12-05 | fr.1 | Lille v AJ Auxerre | 58% / 23% / 19% | Lille 58% (46%–70%) | Lille by 1 | 1–0 | Ayase Ueda 22% |
| 2026-12-05 | fr.1 | Paris v Le Mans | 57% / 20% / 23% | Paris 57% (38%–76%) | Paris by 1 | 2–1 | – |
| 2026-12-05 | fr.1 | Lens v Le Havre | 63% / 20% / 17% | Lens 63% (51%–76%) ★ | Lens by 1 | 1–0 | Florian Thauvin 21% |
| 2026-12-05 | fr.1 | Strasbourg Alsace v Lorient | 52% / 22% / 27% | Strasbourg Alsace 52% (39%–65%) | Strasbourg Alsace by 1 | 1–1 | – |
| 2026-12-05 | it.1 | Monza v Como | 16% / 18% / 66% | Como 66% (52%–81%) ★ | Como by 3+ | 0–2 | Tasos Douvikas 41% |
| 2026-12-05 | it.1 | Frosinone Calcio v Inter | 13% / 14% / 73% | Inter 73% (58%–87%) ★ | Inter by 3+ | 1–2 | Lautaro Martínez 34% |
| 2026-12-05 | it.1 | Napoli v US Lecce | 67% / 20% / 13% | Napoli 67% (56%–78%) ★ | Napoli by 1 | 1–0 | Scott McTominay 29% |
| 2026-12-05 | nl.1 | AZ v PSV | 29% / 19% / 52% | PSV 52% (39%–66%) | PSV by 1 | 1–2 | Mexx Meerdink 29% |
| 2026-12-05 | nl.1 | Fortuna Sittard v PEC Zwolle | 46% / 23% / 31% | Fortuna Sittard 46% (34%–59%) | Draw | 1–1 | – |
| 2026-12-05 | nl.1 | Sparta Rotterdam v NEC | 31% / 21% / 48% | NEC 48% (35%–62%) | Draw | 1–1 | Bryan Linssen 39% |
| 2026-12-05 | nl.1 | Willem II v Feyenoord | 12% / 15% / 73% | Feyenoord 73% (60%–86%) ★ | Feyenoord by 3+ | 0–2 | Anis Hadj Moussa 27% |
| 2026-12-05 | pt.1 | Nacional v Sport Lisboa | 11% / 17% / 72% | Sport Lisboa 72% (60%–83%) ★ | Sport Lisboa by 3+ | 0–2 | Jhon Durán 33% |
| 2026-12-05 | pt.1 | Santa Clara v Porto | 18% / 27% / 55% | Porto 55% (44%–68%) | Porto by 1 | 0–1 | Samu 22% |
| 2026-12-05 | pt.1 | Sporting Clube v Arouca | 62% / 21% / 17% | Sporting Clube 62% (51%–74%) ★ | Sporting Clube by 1 | 1–0 | Pau Víctor 27% |
| 2026-12-05 | sco.1 | Aberdeen v Dundee United | 38% / 24% / 38% | Dundee United 38% (26%–53%) | Draw | 1–1 | – |
| 2026-12-05 | sco.1 | Celtic v St. Johnstone | 83% / 11% / 7% | Celtic 83% (72%–92%) ★ | Celtic by 3+ | 3–0 | Camilo Durán 47% |
| 2026-12-05 | sco.1 | Dundee v Falkirk | 36% / 24% / 40% | Falkirk 40% (27%–56%) | Draw | 1–1 | – |
| 2026-12-05 | sco.1 | Motherwell v Kilmarnock | 54% / 21% / 25% | Motherwell 54% (40%–67%) | Motherwell by 1 | 1–1 | – |
| 2026-12-05 | sco.1 | St. Mirren v Heart of | 26% / 22% / 52% | Heart of 52% (39%–66%) | Heart of by 1 | 1–1 | Sabah Kerjota 19% |
| 2026-12-05 | tr.1 | Amedspor v Alanyaspor | 57% / 20% / 23% | Amedspor 57% (39%–75%) | Amedspor by 1 | 2–1 | – |
| 2026-12-05 | tr.1 | İstanbul Başakşehir v Fenerbahçe | 30% / 22% / 49% | Fenerbahçe 49% (36%–62%) | Draw | 1–1 | Kerem Aktürkoğlu 28% |
| 2026-12-05 | tr.1 | Konyaspor v Gaziantep | 48% / 25% / 27% | Konyaspor 48% (36%–61%) | Draw | 1–0 | – |
| 2026-12-06 | de.1 | Schalke v Dortmund | 14% / 18% / 69% | Dortmund 69% (51%–85%) ★ | Dortmund by 3+ | 0–2 | Serhou Guirassy 46% |
| 2026-12-06 | de.1 | Elversberg v Stuttgart | 26% / 19% / 55% | Stuttgart 55% (35%–75%) | Stuttgart by 1 | 1–2 | Ermedin Demirović 32% |
| 2026-12-06 | en.1 | Everton v Fulham | 40% / 28% / 32% | Everton 40% (29%–51%) | Draw | 1–0 | – |
| 2026-12-06 | en.1 | Newcastle United v Sunderland | 58% / 23% / 20% | Newcastle United 58% (46%–70%) | Newcastle United by 1 | 1–0 | Timur Tutierov 12% |
| 2026-12-06 | en.1 | Tottenham Hotspur v Arsenal | 20% / 24% / 56% | Arsenal 56% (45%–68%) | Arsenal by 1 | 0–1 | Viktor Gyökeres 33% |
| 2026-12-06 | en.2 | Burnley v Preston North | 56% / 22% / 22% | Burnley 56% (44%–68%) | Burnley by 1 | 1–0 | – |
| 2026-12-06 | es.1 | Athletic Club v Real Madrid | 23% / 22% / 55% | Real Madrid 55% (43%–68%) | Real Madrid by 1 | 0–1 | Kylian Mbappé 51% |
| 2026-12-06 | es.1 | CA Osasuna v Elche | 48% / 23% / 29% | CA Osasuna 48% (34%–61%) | Draw | 1–1 | – |
| 2026-12-06 | es.1 | Atlético v Betis | 60% / 21% / 19% | Atlético 60% (49%–71%) ★ | Atlético by 1 | 1–0 | Julián Alvarez 42% |
| 2026-12-06 | es.1 | Getafe v Valencia | 37% / 30% / 33% | Getafe 37% (27%–48%) | Draw | 1–0 | Borja Mayoral 17% |
| 2026-12-06 | fr.1 | ES Troyes v Olympique Lyonnais | 24% / 22% / 54% | Olympique Lyonnais 54% (37%–73%) | Olympique Lyonnais by 1 | 0–1 | Corentin Tolisso 25% |
| 2026-12-06 | fr.1 | Olympique de v OGC Nice | 56% / 20% / 23% | Olympique de 56% (44%–69%) | Olympique de by 1 | 2–1 | Amine Gouiri 35% |
| 2026-12-06 | fr.1 | Stade Rennais v Stade Brestois | 48% / 21% / 31% | Stade Rennais 48% (35%–61%) | Draw | 1–1 | Boulaye Dia 28% |
| 2026-12-06 | gr.1 | Asteras Tripolis v AE Kifisias | 44% / 25% / 32% | Asteras Tripolis 44% (30%–57%) | Draw | 1–1 | – |
| 2026-12-06 | gr.1 | Kalamata v Levadiakos | 35% / 23% / 43% | Levadiakos 43% (25%–63%) | Draw | 1–1 | – |
| 2026-12-06 | gr.1 | OFI Heraklion v Iraklis | 57% / 21% / 22% | OFI Heraklion 57% (39%–75%) | OFI Heraklion by 1 | 1–0 | Taxiarchis Fountas 44% |
| 2026-12-06 | gr.1 | Panathinaikos v Aris Saloniki | 58% / 24% / 18% | Panathinaikos 58% (46%–71%) | Panathinaikos by 1 | 1–0 | Cyriel Dessers 25% |
| 2026-12-06 | gr.1 | PAOK Saloniki v Volos NFC | 82% / 11% / 7% | PAOK Saloniki 82% (72%–91%) ★ | PAOK Saloniki by 3+ | 2–0 | – |
| 2026-12-06 | it.1 | Milan v Parma Calcio | 67% / 19% / 14% | Milan 67% (55%–78%) ★ | Milan by 1 | 1–0 | Alphadjo Cisse 40% |
| 2026-12-06 | it.1 | Genoa CFC v Torino | 42% / 27% / 31% | Genoa CFC 42% (31%–54%) | Draw | 1–0 | – |
| 2026-12-06 | it.1 | Juventus v Udinese Calcio | 66% / 20% / 14% | Juventus 66% (54%–77%) ★ | Juventus by 1 | 1–0 | Nick Woltemade 32% |
| 2026-12-06 | it.1 | SS Lazio v Atalanta BC | 40% / 25% / 35% | SS Lazio 40% (29%–53%) | Draw | 1–1 | Gianluca Scamacca 18% |
| 2026-12-06 | nl.1 | ADO Den v SBV Excelsior | 38% / 22% / 40% | SBV Excelsior 40% (23%–58%) | Draw | 1–1 | – |
| 2026-12-06 | nl.1 | Ajax v Utrecht | 63% / 18% / 20% | Ajax 63% (50%–75%) ★ | Ajax by 3+ | 2–1 | Tolu Arokodare 32% |
| 2026-12-06 | nl.1 | Go Ahead v Twente '65 | 29% / 22% / 50% | Twente '65 50% (37%–63%) | Twente '65 by 1 | 1–1 | Wout Weghorst 33% |
| 2026-12-06 | nl.1 | Heerenveen v Cambuur-Leeuwarden | 58% / 19% / 24% | Heerenveen 58% (39%–75%) | Heerenveen by 1 | 2–1 | – |
| 2026-12-06 | pt.1 | Estrela da v Gil Vicente | 31% / 27% / 43% | Gil Vicente 43% (31%–56%) | Draw | 0–1 | – |
| 2026-12-06 | pt.1 | Famalicão v Académico de | 53% / 25% / 23% | Famalicão 53% (36%–69%) | Famalicão by 1 | 1–0 | – |
| 2026-12-06 | pt.1 | GD Estoril v Vitória Guimarães | 37% / 24% / 40% | Vitória Guimarães 40% (28%–54%) | Draw | 1–1 | – |
| 2026-12-06 | pt.1 | Rio Ave v Casa Pia | 41% / 27% / 32% | Rio Ave 41% (30%–54%) | Draw | 1–0 | – |
| 2026-12-06 | tr.1 | Beşiktaş v Samsunspor | 62% / 20% / 19% | Beşiktaş 62% (49%–74%) ★ | Beşiktaş by 1 | 1–0 | Junior Olaitan 24% |
| 2026-12-06 | tr.1 | Erzurumspor v Kocaelispor | 30% / 30% / 40% | Kocaelispor 40% (26%–58%) | Draw | 0–1 | – |
| 2026-12-06 | tr.1 | Gençlerbirliği v Eyüpspor | 46% / 25% / 28% | Gençlerbirliği 46% (33%–60%) | Draw | 1–0 | – |
| 2026-12-06 | tr.1 | Trabzonspor v Corum | 67% / 17% / 16% | Trabzonspor 67% (50%–83%) ★ | Trabzonspor by 3+ | 2–1 | Mohamed Salah 48% |
| 2026-12-07 | es.1 | Sevilla v Málaga | 63% / 20% / 17% | Sevilla 63% (46%–79%) ★ | Sevilla by 1 | 1–0 | – |
| 2026-12-07 | gr.1 | Panetolikos v Atromitos | 31% / 27% / 42% | Atromitos 42% (30%–56%) | Draw | 0–1 | – |
| 2026-12-07 | it.1 | ACF Fiorentina v Cagliari Calcio | 51% / 23% / 26% | ACF Fiorentina 51% (39%–64%) | ACF Fiorentina by 1 | 1–0 | – |
| 2026-12-07 | it.1 | Venezia v US Sassuolo | 36% / 24% / 40% | US Sassuolo 40% (27%–56%) | Draw | 1–1 | – |
| 2026-12-07 | pt.1 | Alverca v Moreirense | 41% / 26% / 33% | Alverca 41% (28%–55%) | Draw | 1–0 | – |
| 2026-12-07 | sco.1 | Hibernian v Rangers | 30% / 23% / 47% | Rangers 47% (35%–61%) | Draw | 1–1 | – |
| 2026-12-07 | tr.1 | Kasımpaşa v Göztepe | 39% / 24% / 38% | Kasımpaşa 39% (26%–51%) | Draw | 1–1 | – |
| 2026-12-08 | en.2 | Birmingham City v Watford | 56% / 23% / 22% | Birmingham City 56% (44%–68%) | Birmingham City by 1 | 1–0 | – |
| 2026-12-08 | en.2 | Blackburn Rovers v Norwich City | 36% / 24% / 40% | Norwich City 40% (28%–53%) | Draw | 1–1 | – |
| 2026-12-08 | en.2 | Millwall v Sheffield United | 45% / 25% / 30% | Millwall 45% (34%–57%) | Draw | 1–1 | – |
| 2026-12-08 | en.2 | Queens Park v Wolverhampton Wanderers | 35% / 26% / 40% | Wolverhampton Wanderers 40% (29%–52%) | Draw | 1–1 | – |
| 2026-12-08 | en.2 | Swansea City v Bolton Wanderers | 64% / 18% / 18% | Swansea City 64% (47%–80%) ★ | Swansea City by 3+ | 2–1 | – |
| 2026-12-08 | en.2 | West Bromwich v Cardiff City | 60% / 21% / 20% | West Bromwich 60% (47%–73%) | West Bromwich by 1 | 1–0 | – |
| 2026-12-08 | en.2 | West Ham v Middlesbrough | 50% / 23% / 28% | West Ham 50% (38%–62%) | West Ham by 1 | 1–1 | – |
| 2026-12-08 | en.2 | Wrexham v Charlton Athletic | 55% / 24% / 21% | Wrexham 55% (42%–67%) | Wrexham by 1 | 1–0 | – |
| 2026-12-09 | en.2 | Derby County v Bristol City | 42% / 25% / 33% | Derby County 42% (31%–54%) | Draw | 1–1 | – |
| 2026-12-09 | en.2 | Lincoln City v Stoke City | 28% / 26% / 46% | Stoke City 46% (31%–63%) | Draw | 0–1 | – |
| 2026-12-09 | en.2 | Preston North v Portsmouth | 42% / 25% / 33% | Preston North 42% (30%–53%) | Draw | 1–1 | – |
| 2026-12-09 | en.2 | Southampton v Burnley | 52% / 22% / 26% | Southampton 52% (40%–64%) | Southampton by 1 | 1–1 | – |
| 2026-12-11 | en.2 | Bolton Wanderers v Wrexham | 33% / 22% / 46% | Wrexham 46% (29%–64%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Köln v Leipzig | 27% / 21% / 53% | Leipzig 53% (39%–67%) | Leipzig by 1 | 1–2 | Antonio Nusa 29% |
| 2026-12-12 | de.1 | FSV Mainz v Freiburg | 41% / 23% / 36% | FSV Mainz 41% (30%–54%) | Draw | 1–1 | Vincenzo Grifo 25% |
| 2026-12-12 | de.1 | Dortmund v Augsburg | 69% / 17% / 14% | Dortmund 69% (57%–80%) ★ | Dortmund by 3+ | 2–0 | Serhou Guirassy 49% |
| 2026-12-12 | de.1 | Borussia Mönchengladbach v Eintracht Frankfurt | 40% / 21% / 39% | Borussia Mönchengladbach 40% (27%–54%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Hamburger v Schalke | 54% / 23% / 23% | Hamburger 54% (35%–72%) | Hamburger by 1 | 1–0 | – |
| 2026-12-12 | de.1 | Paderborn v Elversberg | 47% / 21% / 32% | Paderborn 47% (24%–70%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Werder Bremen v Bayer Leverkusen | 24% / 21% / 55% | Bayer Leverkusen 55% (42%–68%) | Bayer Leverkusen by 1 | 1–1 | Patrik Schick 34% |
| 2026-12-12 | de.1 | Hoffenheim v Bayern | 13% / 13% / 74% | Bayern 74% (61%–85%) ★ | Bayern by 3+ | 1–3 | Harry Kane 56% |
| 2026-12-12 | de.1 | Stuttgart v Union Berlin | 69% / 17% / 14% | Stuttgart 69% (56%–80%) ★ | Stuttgart by 3+ | 2–0 | Ermedin Demirović 34% |
| 2026-12-12 | en.1 | Arsenal v Bournemouth | 61% / 22% / 17% | Arsenal 61% (50%–72%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 35% |
| 2026-12-12 | en.1 | Brighton & v Everton | 51% / 26% / 24% | Brighton & 51% (40%–63%) | Draw | 1–0 | Georginio Rutter 22% |
| 2026-12-12 | en.1 | Coventry City v Villa | 30% / 22% / 48% | Villa 48% (36%–61%) | Draw | 1–1 | Nicolas Jackson 34% |
| 2026-12-12 | en.1 | Crystal Palace v Man Utd | 36% / 23% / 41% | Man Utd 41% (30%–54%) | Draw | 1–1 | Bruno Fernandes 31% |
| 2026-12-12 | en.1 | Fulham v Brentford | 38% / 25% / 38% | Brentford 38% (27%–51%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Hull City v Tottenham Hotspur | 28% / 23% / 50% | Tottenham Hotspur 50% (38%–63%) | Tottenham Hotspur by 1 | 1–1 | – |
| 2026-12-12 | en.1 | Ipswich Town v Newcastle United | 29% / 21% / 49% | Newcastle United 49% (37%–64%) | Newcastle United by 1 | 1–1 | – |
| 2026-12-12 | en.1 | Liverpool v Leeds United | 54% / 22% / 24% | Liverpool 54% (42%–66%) | Liverpool by 1 | 1–0 | Dominik Szoboszlai 25% |
| 2026-12-12 | en.1 | Man City v Chelsea | 61% / 19% / 20% | Man City 61% (49%–73%) ★ | Man City by 1 | 2–1 | Erling Haaland 44% |
| 2026-12-12 | en.1 | Sunderland v Nottingham Forest | 31% / 28% / 42% | Nottingham Forest 42% (31%–54%) | Draw | 0–1 | Timur Tutierov 14% |
| 2026-12-12 | en.2 | Blackburn Rovers v Derby County | 45% / 25% / 30% | Blackburn Rovers 45% (34%–57%) | Draw | 1–0 | – |
| 2026-12-12 | en.2 | Cardiff City v Southampton | 29% / 21% / 50% | Southampton 50% (37%–65%) | Southampton by 1 | 1–1 | – |
| 2026-12-12 | en.2 | Charlton Athletic v Swansea City | 32% / 26% / 43% | Swansea City 43% (31%–56%) | Draw | 0–1 | – |
| 2026-12-12 | en.2 | Lincoln City v Norwich City | 21% / 21% / 58% | Norwich City 58% (41%–76%) | Norwich City by 1 | 0–1 | – |
| 2026-12-12 | en.2 | Portsmouth v Birmingham City | 39% / 25% / 36% | Portsmouth 39% (27%–50%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Preston North v Middlesbrough | 28% / 23% / 49% | Middlesbrough 49% (37%–62%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Queens Park v Watford | 53% / 23% / 24% | Queens Park 53% (41%–65%) | Queens Park by 1 | 1–0 | – |
| 2026-12-12 | en.2 | Sheffield United v Burnley | 43% / 24% / 33% | Sheffield United 43% (31%–55%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Stoke City v West Bromwich | 35% / 27% / 38% | West Bromwich 38% (28%–50%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | West Ham v Bristol City | 62% / 21% / 18% | West Ham 62% (50%–74%) ★ | West Ham by 1 | 1–0 | – |
| 2026-12-12 | en.2 | Wolverhampton Wanderers v Millwall | 50% / 25% / 25% | Wolverhampton Wanderers 50% (39%–62%) | Draw | 1–0 | – |
| 2026-12-12 | fr.1 | AJ Auxerre v Toulouse | 34% / 25% / 41% | Toulouse 41% (29%–55%) | Draw | 1–1 | – |
| 2026-12-12 | fr.1 | Angers SCO v Strasbourg Alsace | 25% / 23% / 52% | Strasbourg Alsace 52% (39%–66%) | Strasbourg Alsace by 1 | 0–1 | – |
| 2026-12-12 | fr.1 | Lorient v Lille | 32% / 26% / 43% | Lille 43% (32%–56%) | Draw | 1–1 | Ayase Ueda 19% |
| 2026-12-12 | fr.1 | Le Havre v Le Mans | 40% / 23% / 37% | Le Havre 40% (24%–58%) | Draw | 1–1 | – |
| 2026-12-12 | fr.1 | OGC Nice v Lens | 34% / 24% / 43% | Lens 43% (31%–56%) | Draw | 1–1 | Florian Thauvin 16% |
| 2026-12-12 | fr.1 | PSG v Paris | 77% / 13% / 10% | PSG 77% (65%–87%) ★ | PSG by 3+ | 2–0 | Ousmane Dembélé 41% |
| 2026-12-12 | fr.1 | Stade Brestois v ES Troyes | 60% / 20% / 20% | Stade Brestois 60% (42%–77%) | Stade Brestois by 1 | 1–0 | – |
| 2026-12-12 | fr.1 | Stade Rennais v Monaco | 38% / 21% / 41% | Monaco 41% (28%–55%) | Draw | 1–1 | Folarin Balogun 30% |
| 2026-12-12 | nl.1 | Utrecht v Fortuna Sittard | 57% / 21% / 22% | Utrecht 57% (45%–70%) | Utrecht by 1 | 2–1 | – |
| 2026-12-12 | nl.1 | PEC Zwolle v SBV Excelsior | 42% / 23% / 36% | PEC Zwolle 42% (28%–55%) | Draw | 1–1 | – |
| 2026-12-12 | nl.1 | Heerenveen v Go Ahead | 48% / 22% / 31% | Heerenveen 48% (35%–61%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Atlético v Valencia | 69% / 19% / 13% | Atlético 69% (57%–79%) ★ | Atlético by 1 | 1–0 | Julián Alvarez 44% |
| 2026-12-13 | es.1 | Elche v Sevilla | 44% / 24% / 33% | Elche 44% (31%–58%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Levante v Deportivo Alavés | 40% / 25% / 35% | Levante 40% (28%–53%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Málaga v Barça | 6% / 9% / 84% | Barça 84% (70%–95%) ★ | Barça by 3+ | 0–3 | Anthony Gordon 57% |
| 2026-12-13 | es.1 | Deportivo La v Athletic Club | 31% / 25% / 45% | Athletic Club 45% (29%–63%) | Draw | 0–1 | – |
| 2026-12-13 | es.1 | Espanyol de v Celta de | 39% / 26% / 35% | Espanyol de 39% (28%–50%) | Draw | 1–1 | Pablo Durán 15% |
| 2026-12-13 | es.1 | Betis v Real Racing | 69% / 16% / 16% | Betis 69% (51%–84%) ★ | Betis by 3+ | 2–1 | Abde Ezzalzouli 34% |
| 2026-12-13 | es.1 | Real Madrid v CA Osasuna | 80% / 13% / 8% | Real Madrid 80% (70%–89%) ★ | Real Madrid by 3+ | 2–0 | Kylian Mbappé 66% |
| 2026-12-13 | es.1 | Real Sociedad v Getafe | 55% / 24% / 21% | Real Sociedad 55% (43%–67%) | Real Sociedad by 1 | 1–0 | Sergio Gómez 22% |
| 2026-12-13 | es.1 | Villarreal v Rayo Vallecano | 56% / 22% / 22% | Villarreal 56% (44%–68%) | Villarreal by 1 | 1–0 | Tani Oluwaseyi 25% |
| 2026-12-13 | fr.1 | Olympique Lyonnais v Olympique de | 47% / 22% / 31% | Olympique Lyonnais 47% (35%–59%) | Draw | 1–1 | Amine Gouiri 26% |
| 2026-12-13 | it.1 | Atalanta BC v Genoa CFC | 56% / 23% / 21% | Atalanta BC 56% (45%–68%) | Atalanta BC by 1 | 1–0 | Gianluca Scamacca 23% |
| 2026-12-13 | it.1 | Cagliari Calcio v Venezia | 47% / 25% / 28% | Cagliari Calcio 47% (34%–61%) | Draw | 1–0 | – |
| 2026-12-13 | it.1 | Como v Bologna | 55% / 22% / 23% | Como 55% (42%–67%) | Como by 1 | 1–0 | Tasos Douvikas 34% |
| 2026-12-13 | it.1 | Inter v Torino | 77% / 14% / 9% | Inter 77% (66%–87%) ★ | Inter by 3+ | 2–0 | Lautaro Martínez 31% |
| 2026-12-13 | it.1 | Juventus v Monza | 73% / 16% / 11% | Juventus 73% (61%–84%) ★ | Juventus by 3+ | 2–0 | Nick Woltemade 36% |
| 2026-12-13 | it.1 | Parma Calcio v ACF Fiorentina | 29% / 25% / 46% | ACF Fiorentina 46% (35%–59%) | Draw | 0–1 | – |
| 2026-12-13 | it.1 | SS Lazio v Roma | 30% / 24% / 46% | Roma 46% (34%–59%) | Draw | 1–1 | Donyell Malen 32% |
| 2026-12-13 | it.1 | Napoli v Milan | 42% / 24% / 34% | Napoli 42% (31%–54%) | Draw | 1–1 | Alphadjo Cisse 27% |
| 2026-12-13 | it.1 | Udinese Calcio v Frosinone Calcio | 42% / 22% / 37% | Udinese Calcio 42% (26%–58%) | Draw | 1–1 | – |
| 2026-12-13 | it.1 | US Lecce v US Sassuolo | 34% / 25% / 41% | US Sassuolo 41% (29%–55%) | Draw | 1–1 | – |
| 2026-12-13 | nl.1 | Ajax v Cambuur-Leeuwarden | 75% / 13% / 12% | Ajax 75% (59%–89%) ★ | Ajax by 3+ | 3–1 | Tolu Arokodare 40% |
| 2026-12-13 | nl.1 | AZ v NEC | 53% / 20% / 27% | AZ 53% (40%–66%) | AZ by 1 | 2–1 | Mexx Meerdink 36% |
| 2026-12-13 | nl.1 | Groningen v Feyenoord | 25% / 20% / 55% | Feyenoord 55% (41%–69%) | Feyenoord by 1 | 1–2 | Anis Hadj Moussa 22% |
| 2026-12-13 | nl.1 | PSV v Telstar | 84% / 9% / 7% | PSV 84% (74%–92%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 32% |
| 2026-12-13 | nl.1 | Willem II v ADO Den | 38% / 23% / 39% | ADO Den 39% (23%–59%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Académico de v Arouca | 39% / 24% / 37% | Académico de 39% (23%–57%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Casa Pia v Nacional | 39% / 27% / 33% | Casa Pia 39% (28%–51%) | Draw | 1–0 | – |
| 2026-12-13 | pt.1 | CS Marítimo v Rio Ave | 38% / 25% / 37% | CS Marítimo 38% (22%–56%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Porto v Estrela da | 78% / 15% / 7% | Porto 78% (68%–88%) ★ | Porto by 3+ | 2–0 | Samu 34% |
| 2026-12-13 | pt.1 | GD Estoril v Santa Clara | 38% / 26% / 36% | GD Estoril 38% (27%–51%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Gil Vicente v Sporting | 17% / 21% / 62% | Sporting 62% (50%–75%) ★ | Sporting by 1 | 0–1 | Luis Suárez 40% |
| 2026-12-13 | pt.1 | Moreirense v Famalicão | 32% / 28% / 40% | Famalicão 40% (29%–53%) | Draw | 0–1 | – |
| 2026-12-13 | pt.1 | Sport Lisboa v Sporting Clube | 59% / 22% / 20% | Sport Lisboa 59% (47%–70%) | Sport Lisboa by 1 | 1–0 | Jhon Durán 28% |
| 2026-12-13 | pt.1 | Vitória Guimarães v Alverca | 53% / 24% / 23% | Vitória Guimarães 53% (40%–66%) | Vitória Guimarães by 1 | 1–0 | – |

### UEFA club-competition scenarios (5,000 minute-by-minute simulations each)

| Match | First goal H / none / A | Favourite wins after conceding first | Favourite trails / trails by 2 | Favourite drops a lead | Likeliest HT/FT | Late winner (level at 75') | Goal in each 15' block |
|---|---|---|---|---|---|---|---|
| AEK Athen v Galatasaray | 49% / 4% / 47% | AEK Athen: 15% | 57% / 27% | 19% | H/H 23%, A/A 23% | 12% | 37% 41% 41% 42% 46% 50% |
| Roma v Sporting | 56% / 3% / 42% | Roma: 22% | 51% / 21% | 18% | H/H 31%, A/A 16% | 12% | 40% 43% 44% 45% 49% 53% |
| Villa v PSG | 48% / 3% / 49% | Villa: 16% | 60% / 28% | 20% | A/A 24%, H/H 23% | 12% | 39% 43% 44% 44% 48% 52% |
| Barça v Man City | 56% / 1% / 43% | Barça: 27% | 56% / 27% | 21% | H/H 31%, A/A 18% | 12% | 47% 50% 52% 52% 57% 61% |
| Bayern v Slavia | 85% / 1% / 14% | Bayern: 68% | 16% / 3% | 4% | H/H 74%, D/H 14% | 5% | 50% 53% 54% 55% 60% 64% |
| Man Utd v Leipzig | 58% / 2% / 40% | Man Utd: 27% | 49% / 20% | 18% | H/H 35%, D/H 15% | 12% | 43% 46% 47% 47% 52% 56% |
| Napoli v Brugge | 52% / 3% / 45% | Napoli: 20% | 56% / 26% | 21% | H/H 27%, A/A 20% | 12% | 42% 45% 46% 46% 51% 55% |
| Viking v Feyenoord | 55% / 2% / 43% | Viking: 26% | 54% / 25% | 20% | H/H 31%, A/A 18% | 12% | 44% 48% 49% 50% 55% 59% |
| Villarreal v Sabah | 76% / 1% / 23% | Villarreal: 54% | 28% / 8% | 9% | H/H 62%, D/H 15% | 7% | 49% 53% 54% 55% 60% 64% |
| Arsenal v Real Madrid | 63% / 5% / 32% | Arsenal: 26% | 37% / 11% | 13% | H/H 38%, D/H 19% | 11% | 35% 38% 38% 39% 43% 47% |
| Dortmund v Inter | 49% / 3% / 48% | Dortmund: 16% | 59% / 28% | 20% | H/H 24%, A/A 23% | 12% | 39% 42% 43% 44% 48% 52% |
| LASK v Fenerbahçe | 42% / 3% / 55% | Fenerbahçe: 23% | 51% / 22% | 19% | A/A 31%, H/H 17% | 11% | 41% 44% 45% 46% 50% 55% |
| Liverpool v Porto | 65% / 4% / 31% | Liverpool: 32% | 36% / 10% | 13% | H/H 40%, D/H 19% | 11% | 37% 40% 41% 41% 45% 49% |
| PSV v Atlético | 48% / 2% / 50% | Atlético: 18% | 59% / 29% | 22% | A/A 25%, H/H 22% | 12% | 42% 46% 47% 47% 52% 56% |
| Lens v Bodø/Glimt | 51% / 3% / 46% | Lens: 18% | 56% / 25% | 19% | H/H 26%, A/A 21% | 12% | 40% 43% 44% 44% 49% 53% |
| Betis v Como | 50% / 3% / 47% | Betis: 17% | 58% / 27% | 20% | H/H 24%, A/A 22% | 12% | 40% 43% 44% 44% 49% 53% |
| ŠK Slovan v Shakhtar Donetsk | 35% / 5% / 60% | Shakhtar Donetsk: 24% | 41% / 14% | 14% | A/A 36%, D/A 17% | 11% | 35% 38% 38% 39% 43% 47% |
| Stuttgart v Lille | 58% / 5% / 38% | Stuttgart: 21% | 45% / 16% | 16% | H/H 32%, D/H 17% | 11% | 35% 38% 39% 39% 44% 48% |
| Milan v Sunderland | 57% / 8% / 34% | Milan: 17% | 39% / 12% | 14% | H/H 31%, D/H 18% | 11% | 30% 32% 32% 34% 37% 41% |
| Bournemouth v Viktoria Plzeň | 70% / 8% / 23% | Bournemouth: 28% | 25% / 5% | 9% | H/H 45%, D/H 21% | 9% | 31% 34% 34% 35% 39% 42% |
| Ararat-Armenia v NEC | 32% / 4% / 64% | NEC: 29% | 37% / 12% | 12% | A/A 41%, D/A 18% | 11% | 36% 40% 40% 41% 45% 49% |
| AZ v Sturm Graz | 61% / 6% / 34% | AZ: 23% | 39% / 12% | 14% | H/H 35%, D/H 19% | 11% | 33% 36% 37% 38% 42% 45% |
| Bayer Leverkusen v Beşiktaş | 70% / 4% / 26% | Bayer Leverkusen: 36% | 29% / 7% | 11% | H/H 46%, D/H 20% | 10% | 36% 39% 40% 40% 44% 49% |
| Celje v Olympiakos SFP | 32% / 7% / 61% | Olympiakos SFP: 23% | 36% / 11% | 12% | A/A 36%, D/A 19% | 11% | 32% 35% 35% 36% 40% 43% |
| Red Bull v Sparta Praha | 58% / 4% / 38% | Red Bull: 23% | 46% / 17% | 16% | H/H 33%, D/H 16% | 12% | 37% 41% 41% 42% 46% 50% |
| H. Beer-Sheva v Juventus | 23% / 9% / 68% | Juventus: 31% | 25% / 5% | 9% | A/A 44%, D/A 21% | 9% | 30% 32% 32% 34% 37% 40% |
| Jagiellonia v Crystal Palace | 37% / 9% / 55% | Crystal Palace: 18% | 41% / 13% | 13% | A/A 30%, D/A 17% | 11% | 30% 32% 32% 33% 37% 40% |
| Lech Poznań v Ferencváros | 48% / 4% / 48% | Ferencváros: 16% | 57% / 26% | 19% | A/A 24%, H/H 23% | 12% | 38% 41% 41% 42% 46% 50% |
| Levski Sofia v Lillestrøm | 49% / 18% / 33% | Levski Sofia: 10% | 36% / 10% | 10% | D/D 25%, H/H 24% | 11% | 22% 24% 24% 26% 28% 31% |
| Olympique de v Celta de | 56% / 4% / 39% | Olympique de: 21% | 47% / 17% | 17% | H/H 31%, D/H 16% | 12% | 36% 39% 40% 40% 44% 48% |
| Olympique Lyonnais v Royale Union | 47% / 8% / 45% | Olympique Lyonnais: 11% | 52% / 21% | 16% | H/H 22%, A/A 21% | 11% | 30% 33% 33% 34% 38% 41% |
| Omonia v Celtic | 51% / 5% / 44% | Omonia: 16% | 52% / 22% | 17% | H/H 25%, A/A 19% | 12% | 34% 38% 38% 38% 43% 47% |
| RSC Anderlecht v Hoffenheim | 54% / 5% / 41% | RSC Anderlecht: 18% | 49% / 19% | 17% | H/H 28%, A/A 17% | 12% | 35% 38% 39% 39% 43% 47% |
| Sport Lisboa v OFI Heraklion | 82% / 2% / 16% | Sport Lisboa: 57% | 17% / 3% | 5% | H/H 66%, D/H 18% | 7% | 43% 46% 47% 48% 52% 56% |
| Stade Rennais v Dinamo Zagreb | 62% / 3% / 35% | Stade Rennais: 29% | 42% / 14% | 15% | H/H 38%, D/H 17% | 11% | 39% 43% 43% 44% 49% 53% |
| Aarhus v Twente '65 | 44% / 7% / 50% | Twente '65: 15% | 50% / 21% | 15% | A/A 25%, H/H 20% | 11% | 32% 35% 35% 36% 41% 44% |
| Brann v Sporting Clube | 45% / 8% / 48% | Sporting Clube: 14% | 51% / 21% | 16% | A/A 23%, H/H 20% | 11% | 31% 33% 34% 35% 39% 42% |
| Brighton & v Monaco | 67% / 5% / 28% | Brighton &: 30% | 33% / 9% | 12% | H/H 42%, D/H 20% | 10% | 35% 38% 39% 39% 43% 47% |
| Copenhagen v Lugano | 65% / 5% / 31% | Copenhagen: 29% | 36% / 10% | 13% | H/H 40%, D/H 19% | 10% | 36% 39% 40% 40% 44% 49% |
| Egnatia v Kauno Žalgiris | 69% / 6% / 25% | Egnatia: 30% | 29% / 7% | 11% | H/H 44%, D/H 21% | 10% | 34% 37% 37% 38% 42% 46% |
| Getafe v Inter Escaldes | 75% / 4% / 20% | Getafe: 41% | 23% / 4% | 8% | H/H 53%, D/H 21% | 9% | 37% 39% 40% 41% 45% 49% |
| Hajduk Split v Nordsjælland | 33% / 9% / 58% | Nordsjælland: 20% | 37% / 12% | 13% | A/A 33%, D/A 18% | 11% | 30% 32% 32% 34% 37% 41% |
| Heart of v Borac | 64% / 6% / 31% | Heart of: 25% | 36% / 10% | 13% | H/H 38%, D/H 19% | 10% | 34% 37% 38% 38% 42% 46% |
| Iberia Tbilisi v Crvena Zvezda | 25% / 7% / 68% | Crvena Zvezda: 31% | 27% / 6% | 9% | A/A 45%, D/A 20% | 9% | 32% 34% 35% 36% 40% 43% |
| Kairat Almaty v Univ. Craiova | 45% / 12% / 43% | Kairat Almaty: 9% | 48% / 18% | 13% | H/H 21%, D/D 20% | 11% | 27% 29% 29% 31% 34% 37% |
| KuPS Kuopio v CSKA Sofia | 44% / 13% / 43% | KuPS Kuopio: 8% | 48% / 18% | 13% | D/D 21%, A/A 20% | 12% | 25% 28% 28% 29% 32% 36% |
| L. Red v Midtjylland | 22% / 6% / 73% | Midtjylland: 37% | 24% / 5% | 8% | A/A 50%, D/A 21% | 9% | 34% 37% 37% 38% 43% 46% |
| Mjällby v Pafos | 45% / 12% / 43% | Mjällby: 9% | 48% / 19% | 14% | H/H 21%, D/D 20% | 11% | 27% 29% 29% 31% 34% 37% |
| Riga v Atalanta BC | 24% / 5% / 71% | Atalanta BC: 36% | 28% / 6% | 9% | A/A 49%, D/A 20% | 9% | 36% 39% 39% 40% 45% 48% |
| Freiburg v Panathinaikos | 61% / 7% / 33% | Freiburg: 21% | 38% / 11% | 13% | H/H 35%, D/H 18% | 10% | 32% 35% 35% 36% 40% 43% |
| Sint-Truidense VV v Ajax | 48% / 4% / 48% | Ajax: 16% | 57% / 25% | 19% | A/A 24%, H/H 22% | 12% | 36% 40% 40% 41% 45% 49% |
| Thun v KAA Gent | 43% / 7% / 51% | KAA Gent: 16% | 49% / 20% | 15% | A/A 27%, H/H 19% | 11% | 32% 35% 35% 36% 40% 44% |
| Trabzonspor v Jablonec | 56% / 8% / 36% | Trabzonspor: 17% | 42% / 14% | 14% | H/H 30%, D/H 17% | 11% | 31% 33% 34% 35% 39% 42% |

★ = high-probability pick (≥60% and the low end of its range ≥45%).

## League offsets (shared by every club from the country in cross-border games)

| Country | Offset | ± |
|---|---|---|
| ENG | +0.50 | 0.05 |
| ESP | +0.35 | 0.05 |
| GER | +0.31 | 0.05 |
| ITA | +0.27 | 0.05 |
| FRA | +0.27 | 0.05 |
| BEL | +0.11 | 0.06 |
| DEN | +0.10 | 0.06 |
| POR | +0.09 | 0.06 |
| NOR | +0.06 | 0.06 |
| NED | +0.04 | 0.05 |
| TUR | +0.01 | 0.06 |
| CRO | -0.02 | 0.07 |

## Strongest clubs (expected goal difference per game vs a zero-rated side)

| Club | Strength | ± |
|---|---|---|
| FC Barcelona | +3.45 | 0.11 |
| FC Bayern München | +3.22 | 0.11 |
| Real Madrid CF | +2.79 | 0.11 |
| Manchester City FC | +2.78 | 0.11 |
| Paris Saint-Germain FC | +2.77 | 0.11 |
| Arsenal FC | +2.64 | 0.12 |
| Liverpool FC | +2.60 | 0.11 |
| FC Internazionale Milano | +2.49 | 0.12 |
| AFC Bournemouth | +2.03 | 0.12 |
| Aston Villa FC | +2.01 | 0.11 |
| Club Atlético de Madrid | +1.98 | 0.11 |
| Chelsea FC | +1.97 | 0.12 |
| Newcastle United FC | +1.96 | 0.12 |
| Brighton & Hove Albion FC | +1.96 | 0.12 |
| Brentford FC | +1.95 | 0.12 |
| AS Roma | +1.95 | 0.12 |
| Sporting Clube de Portugal | +1.86 | 0.12 |
| Manchester United FC | +1.85 | 0.11 |
| Leeds United FC | +1.85 | 0.12 |
| Club Brugge KV | +1.85 | 0.12 |
