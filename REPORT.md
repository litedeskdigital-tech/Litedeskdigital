# Model report

Generated 2026-12-17. Ratings include results up to 2026-12-16. Parameter set v4 (tuned 2026-12-10).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 16 files, 2002 league results this season, UEFA player stats 2026-27: 2075 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 591 matches: model log loss 0.992, market 0.978 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 794; log loss 0.990 (1.099 = guessing); most-likely outcome right 52%
- High-probability picks: 203, won 72% (they average 71% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.989 over 793 games

Champions League only:

- Scored predictions: 63; log loss 0.997 (1.099 = guessing); most-likely outcome right 59%
- High-probability picks: 23, won 65% (they average 73% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.981 over 63 games

Europa League only:

- Scored predictions: 68; log loss 1.024 (1.099 = guessing); most-likely outcome right 54%
- High-probability picks: 22, won 55% (they average 70% predicted)
- Latest refreshed call (last update before kick-off): log loss 1.016 over 68 games

Conference League only:

- Scored predictions: 72; log loss 0.945 (1.099 = guessing); most-likely outcome right 56%
- High-probability picks: 27, won 70% (they average 73% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.947 over 72 games

| Predicted band | Mean predicted | Happened | n |
|---|---|---|---|
| 0–20% | 15% | 16% | 473 |
| 20–40% | 27% | 28% | 1198 |
| 40–60% | 49% | 47% | 483 |
| 60–80% | 68% | 68% | 194 |
| 80–100% | 85% | 79% | 34 |

## Walk-forward backtest (all history)

all 15272 matches log loss 0.991, accuracy 52%; Champions League 507 matches log loss 0.893, accuracy 60%

## Learning

- Last tuning check 2026-12-10: tuned — calibration slip: last 200 predictions log loss 1.060 vs expected 0.983 (z=2.16)
- Settings: drift 0.00005/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-15 Peterborough United v Notts County (en.3): Close call: the pick Peterborough United had only 46%; 1-4 was priced at 30%. Ratings moved: Peterborough United attack -0.012, defence -0.032; Notts County attack +0.076, defence +0.024.
- 2026-12-15 Doncaster Rovers v Oxford United (en.3): Close call: the pick Oxford United had only 53%; 1-0 was priced at 23%. Ratings moved: Doncaster Rovers attack +0.003, defence +0.010; Oxford United attack -0.010, defence -0.002.
- 2026-12-15 Barnsley v Milton Keynes (en.3): Drawn 1-1; the model gave the draw 21% and leaned Barnsley (39%). Ratings moved: Barnsley attack -0.010, defence +0.012; Milton Keynes attack -0.023, defence +0.016.
- 2026-12-14 AE Kifisias v OFI Heraklion (gr.1): Drawn 2-2; the model gave the draw 23% and leaned AE Kifisias (40%). Ratings moved: AE Kifisias attack -0.006, defence -0.007; OFI Heraklion attack +0.007, defence +0.004.
- 2026-12-13 PAOK Saloniki v Panathinaikos (gr.1): Close call: the pick PAOK Saloniki had only 44%; 1-2 was priced at 33%. Ratings moved: PAOK Saloniki attack -0.004, defence -0.008; Panathinaikos attack +0.006, defence +0.004.
- 2026-12-13 KAA Gent v Sint-Truidense VV (be.1): Drawn 2-2; the model gave the draw 24% and leaned KAA Gent (43%). Ratings moved: KAA Gent attack -0.003, defence -0.007; Sint-Truidense VV attack +0.007, defence +0.003.
- 2026-12-13 Moreirense v Famalicão (pt.1): Drawn 2-2; the model gave the draw 28% and leaned Famalicão (40%). Ratings moved: Moreirense attack +0.011, defence -0.008; Famalicão attack +0.009, defence -0.011.
- 2026-12-13 CS Marítimo v Rio Ave (pt.1): Close call: the pick CS Marítimo had only 38%; 1-2 was priced at 37%. Ratings moved: CS Marítimo attack -0.024, defence -0.023; Rio Ave attack +0.014, defence +0.010.
- 2026-12-13 Casa Pia v Nacional (pt.1): Close call: the pick Casa Pia had only 39%; 0-1 was priced at 33%. Ratings moved: Casa Pia attack -0.010, defence +0.007; Nacional attack -0.009, defence +0.009.
- 2026-12-13 Académico de v Arouca (pt.1): Drawn 1-1; the model gave the draw 24% and leaned Académico de (39%). Ratings moved: Académico de attack +0.009, defence +0.005; Arouca attack -0.003, defence -0.004.
- 2026-12-13 Willem II v ADO Den (nl.1): Drawn 0-0; the model gave the draw 23% and leaned ADO Den (39%). Ratings moved: Willem II attack -0.035, defence +0.017; ADO Den attack -0.032, defence +0.034.
- 2026-12-13 Groningen v Feyenoord (nl.1): Close call: the pick Feyenoord had only 55%; 6-5 was priced at 25%. Ratings moved: Groningen attack +0.053, defence -0.034; Feyenoord attack +0.025, defence -0.044.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-17 | ecl | Ajax v Getafe | 58% / 23% / 19% | Ajax 58% (44%–72%) | Ajax by 1 | 1–0 | Tolu Arokodare 26% |
| 2026-12-17 | ecl | Monaco v L. Red | 96% / 3% / 1% | Monaco 96% (89%–99%) ★ | Monaco by 3+ | 4–0 | Folarin Balogun 61% |
| 2026-12-17 | ecl | Atalanta BC v Mjällby | 82% / 12% / 6% | Atalanta BC 82% (67%–95%) ★ | Atalanta BC by 3+ | 2–0 | Éderson 33% |
| 2026-12-17 | ecl | Borac v Riga | 55% / 22% / 23% | Borac 55% (33%–77%) | Borac by 1 | 1–0 | Matej Deket 33% |
| 2026-12-17 | ecl | CSKA Sofia v Thun | 45% / 23% / 33% | CSKA Sofia 45% (22%–69%) | Draw | 1–1 | Leandro Godoy 42% |
| 2026-12-17 | ecl | Twente '65 v Kairat Almaty | 77% / 16% / 8% | Twente '65 77% (61%–90%) ★ | Twente '65 by 3+ | 2–0 | Wout Weghorst 36% |
| 2026-12-17 | ecl | Crvena Zvezda v Trabzonspor | 43% / 23% / 33% | Crvena Zvezda 43% (27%–62%) | Draw | 1–1 | Mohamed Salah 28% |
| 2026-12-17 | ecl | Inter Escaldes v Aarhus | 22% / 19% / 59% | Aarhus 59% (36%–84%) | Aarhus by 3+ | 1–2 | Faysal Chouaib 31% |
| 2026-12-17 | ecl | Jablonec v Iberia Tbilisi | 79% / 14% / 6% | Jablonec 79% (61%–94%) ★ | Jablonec by 3+ | 2–0 | Antonín Růsek 29% |
| 2026-12-17 | ecl | KAA Gent v Brann | 45% / 25% / 30% | KAA Gent 45% (28%–62%) | Draw | 1–0 | Niklas Castro 26% |
| 2026-12-17 | ecl | Kauno Žalgiris v Freiburg | 7% / 13% / 81% | Freiburg 81% (64%–94%) ★ | Freiburg by 3+ | 0–2 | Vincenzo Grifo 41% |
| 2026-12-17 | ecl | Lugano v Sint-Truidense VV | 42% / 21% / 37% | Lugano 42% (23%–63%) | Draw | 1–1 | Samed Baždar 24% |
| 2026-12-17 | ecl | Midtjylland v Hajduk Split | 73% / 16% / 11% | Midtjylland 73% (53%–90%) ★ | Midtjylland by 3+ | 2–0 | Mileta Rajovic 29% |
| 2026-12-17 | ecl | Nordsjælland v KuPS Kuopio | 88% / 9% / 3% | Nordsjælland 88% (73%–97%) ★ | Nordsjælland by 3+ | 2–0 | Ibrahim Adel 53% |
| 2026-12-17 | ecl | Pafos v Heart of | 45% / 23% / 32% | Pafos 45% (27%–64%) | Draw | 1–1 | Anderson 22% |
| 2026-12-17 | ecl | Panathinaikos v Brighton & | 24% / 24% / 53% | Brighton & 53% (38%–69%) | Brighton & by 1 | 0–1 | Ibrahim Osman 24% |
| 2026-12-17 | ecl | Sporting Clube v Egnatia | 75% / 15% / 10% | Sporting Clube 75% (59%–90%) ★ | Sporting Clube by 3+ | 2–0 | Ricardo Horta 34% |
| 2026-12-17 | ecl | Univ. Craiova v Copenhagen | 33% / 24% / 44% | Copenhagen 44% (24%–67%) | Draw | 1–1 | Assad Al Hamlawi 25% |
| 2026-12-18 | en.2 | West Bromwich v Sheffield United | 47% / 24% / 29% | West Bromwich 47% (33%–62%) | Draw | 1–1 | – |
| 2026-12-18 | nl.1 | Telstar v Willem II | 59% / 20% / 21% | Telstar 59% (42%–76%) | Telstar by 1 | 1–0 | – |
| 2026-12-19 | de.1 | Union Berlin v Hoffenheim | 28% / 21% / 52% | Hoffenheim 52% (36%–69%) | Hoffenheim by 1 | 1–2 | Fisnik Asllani 33% |
| 2026-12-19 | de.1 | FSV Mainz v Köln | 49% / 22% / 29% | FSV Mainz 49% (33%–65%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Bayer Leverkusen v Eintracht Frankfurt | 69% / 16% / 15% | Bayer Leverkusen 69% (54%–83%) ★ | Bayer Leverkusen by 3+ | 2–1 | Patrik Schick 41% |
| 2026-12-19 | de.1 | Augsburg v Paderborn | 50% / 21% / 29% | Augsburg 50% (30%–70%) | Augsburg by 1 | 1–1 | – |
| 2026-12-19 | de.1 | Bayern v Werder Bremen | 84% / 10% / 7% | Bayern 84% (71%–93%) ★ | Bayern by 3+ | 3–0 | Harry Kane 56% |
| 2026-12-19 | de.1 | Schalke v Borussia Mönchengladbach | 42% / 23% / 35% | Schalke 42% (25%–63%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Leipzig v Dortmund | 40% / 22% / 39% | Leipzig 40% (25%–55%) | Draw | 1–1 | Serhou Guirassy 37% |
| 2026-12-19 | de.1 | Freiburg v Stuttgart | 47% / 21% / 32% | Freiburg 47% (32%–62%) | Draw | 1–1 | Vincenzo Grifo 31% |
| 2026-12-19 | de.1 | Elversberg v Hamburger | 58% / 19% / 23% | Elversberg 58% (38%–78%) | Elversberg by 1 | 2–1 | – |
| 2026-12-19 | en.1 | Bournemouth v Coventry City | 64% / 18% / 18% | Bournemouth 64% (48%–79%) ★ | Bournemouth by 3+ | 2–1 | Álvaro Rodríguez 38% |
| 2026-12-19 | en.1 | Arsenal v Man Utd | 68% / 19% / 14% | Arsenal 68% (54%–80%) ★ | Arsenal by 1 | 2–0 | Viktor Gyökeres 44% |
| 2026-12-19 | en.1 | Brentford v Newcastle United | 49% / 22% / 29% | Brentford 49% (33%–65%) | Draw | 1–1 | – |
| 2026-12-19 | en.1 | Brighton & v Ipswich Town | 67% / 18% / 15% | Brighton & 67% (52%–81%) ★ | Brighton & by 3+ | 2–0 | Ibrahim Osman 36% |
| 2026-12-19 | en.1 | Chelsea v Villa | 39% / 22% / 39% | Villa 39% (25%–56%) | Draw | 1–1 | Nicolas Jackson 32% |
| 2026-12-19 | en.1 | Leeds United v Fulham | 49% / 25% / 26% | Leeds United 49% (35%–64%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Liverpool v Tottenham Hotspur | 56% / 21% / 23% | Liverpool 56% (42%–71%) | Liverpool by 1 | 1–0 | Dominik Szoboszlai 25% |
| 2026-12-19 | en.1 | Man City v Hull City | 73% / 16% / 12% | Man City 73% (60%–86%) ★ | Man City by 3+ | 2–0 | Erling Haaland 51% |
| 2026-12-19 | en.1 | Nottingham Forest v Everton | 46% / 26% / 29% | Nottingham Forest 46% (32%–60%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Sunderland v Crystal Palace | 40% / 26% / 34% | Sunderland 40% (27%–54%) | Draw | 1–1 | Jean-Philippe Mateta 18% |
| 2026-12-19 | en.2 | Birmingham City v West Ham | 35% / 24% / 42% | West Ham 42% (28%–58%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Bristol City v Cardiff City | 45% / 22% / 33% | Bristol City 45% (28%–62%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Burnley v Stoke City | 48% / 25% / 27% | Burnley 48% (34%–63%) | Draw | 1–0 | – |
| 2026-12-19 | en.2 | Derby County v Lincoln City | 53% / 22% / 25% | Derby County 53% (36%–70%) | Derby County by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Middlesbrough v Portsmouth | 61% / 22% / 18% | Middlesbrough 61% (47%–75%) ★ | Middlesbrough by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Millwall v Charlton Athletic | 56% / 24% / 20% | Millwall 56% (42%–71%) | Millwall by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Norwich City v Wolverhampton Wanderers | 39% / 24% / 36% | Norwich City 39% (26%–54%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Southampton v Blackburn Rovers | 61% / 21% / 19% | Southampton 61% (46%–75%) ★ | Southampton by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Swansea City v Preston North | 58% / 21% / 21% | Swansea City 58% (43%–73%) | Swansea City by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Watford v Bolton Wanderers | 43% / 22% / 35% | Watford 43% (26%–60%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Wrexham v Queens Park | 47% / 24% / 29% | Wrexham 47% (33%–61%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Utrecht v Heerenveen | 40% / 22% / 38% | Utrecht 40% (25%–56%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Fortuna Sittard v Sparta Rotterdam | 44% / 23% / 33% | Fortuna Sittard 44% (29%–60%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | SBV Excelsior v AZ | 26% / 21% / 54% | AZ 54% (39%–71%) | AZ by 1 | 1–2 | Mexx Meerdink 34% |
| 2026-12-20 | es.1 | Athletic Club v Betis | 45% / 24% / 31% | Athletic Club 45% (31%–60%) | Draw | 1–1 | Abde Ezzalzouli 18% |
| 2026-12-20 | es.1 | CA Osasuna v Villarreal | 32% / 22% / 46% | Villarreal 46% (31%–63%) | Draw | 1–1 | Georges Mikautadze 22% |
| 2026-12-20 | es.1 | Deportivo Alavés v Elche | 50% / 23% / 27% | Deportivo Alavés 50% (35%–66%) | Deportivo Alavés by 1 | 1–1 | – |
| 2026-12-20 | es.1 | Barça v Real Sociedad | 86% / 8% / 6% | Barça 86% (75%–94%) ★ | Barça by 3+ | 3–1 | Anthony Gordon 60% |
| 2026-12-20 | es.1 | Getafe v Levante | 38% / 26% / 36% | Getafe 38% (25%–52%) | Draw | 1–1 | Ramón Terrats 15% |
| 2026-12-20 | es.1 | Rayo Vallecano v Málaga | 62% / 21% / 18% | Rayo Vallecano 62% (44%–79%) | Rayo Vallecano by 1 | 1–0 | – |
| 2026-12-20 | es.1 | Celta de v Atlético | 28% / 24% / 48% | Atlético 48% (35%–63%) | Draw | 1–1 | Julián Alvarez 37% |
| 2026-12-20 | es.1 | Deportivo La v Real Madrid | 15% / 18% / 67% | Real Madrid 67% (49%–85%) ★ | Real Madrid by 3+ | 0–2 | Kylian Mbappé 60% |
| 2026-12-20 | es.1 | Sevilla v Real Racing | 55% / 19% / 25% | Sevilla 55% (35%–74%) | Sevilla by 1 | 2–1 | – |
| 2026-12-20 | es.1 | Valencia v Espanyol de | 45% / 26% / 29% | Valencia 45% (31%–60%) | Draw | 1–0 | – |
| 2026-12-20 | it.1 | Milan v Como | 36% / 24% / 40% | Como 40% (26%–55%) | Draw | 1–1 | Tasos Douvikas 28% |
| 2026-12-20 | it.1 | ACF Fiorentina v Bologna | 38% / 24% / 39% | Bologna 39% (25%–55%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Roma v Juventus | 46% / 23% / 30% | Roma 46% (32%–61%) | Draw | 1–1 | Donyell Malen 32% |
| 2026-12-20 | it.1 | Atalanta BC v Napoli | 39% / 24% / 37% | Atalanta BC 39% (26%–54%) | Draw | 1–1 | Rasmus Højlund 24% |
| 2026-12-20 | it.1 | Frosinone Calcio v SS Lazio | 33% / 20% / 46% | SS Lazio 46% (28%–67%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Genoa CFC v Udinese Calcio | 44% / 25% / 31% | Genoa CFC 44% (29%–59%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Torino v Cagliari Calcio | 45% / 25% / 30% | Torino 45% (31%–61%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | US Lecce v Inter | 10% / 15% / 75% | Inter 75% (61%–88%) ★ | Inter by 3+ | 0–2 | Lautaro Martínez 31% |
| 2026-12-20 | it.1 | US Sassuolo v Parma Calcio | 46% / 24% / 30% | US Sassuolo 46% (31%–62%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Venezia v Monza | 41% / 24% / 35% | Venezia 41% (23%–59%) | Draw | 1–1 | – |
| 2026-12-20 | nl.1 | Feyenoord v Twente '65 | 45% / 21% / 34% | Feyenoord 45% (30%–60%) | Draw | 1–1 | Wout Weghorst 26% |
| 2026-12-20 | nl.1 | Go Ahead v Ajax | 24% / 19% / 56% | Ajax 56% (41%–73%) | Ajax by 1 | 1–2 | Tolu Arokodare 30% |
| 2026-12-20 | nl.1 | NEC v ADO Den | 65% / 17% / 18% | NEC 65% (46%–82%) ★ | NEC by 3+ | 2–1 | Bryan Linssen 48% |
| 2026-12-20 | nl.1 | PSV v PEC Zwolle | 86% / 9% / 6% | PSV 86% (75%–94%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 32% |
| 2026-12-20 | nl.1 | Cambuur-Leeuwarden v Groningen | 43% / 20% / 37% | Cambuur-Leeuwarden 43% (25%–64%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Nacional v Moreirense | 42% / 27% / 32% | Nacional 42% (28%–57%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Santa Clara v Vitória Guimarães | 41% / 29% / 30% | Santa Clara 41% (27%–55%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Estrela da v CS Marítimo | 45% / 24% / 32% | Estrela da 45% (26%–64%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Alverca v Gil Vicente | 38% / 26% / 36% | Alverca 38% (24%–53%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Arouca v Casa Pia | 54% / 23% / 23% | Arouca 54% (39%–70%) | Arouca by 1 | 1–0 | – |
| 2026-12-20 | pt.1 | Famalicão v Porto | 20% / 25% / 55% | Porto 55% (40%–71%) | Porto by 1 | 0–1 | Samu 24% |
| 2026-12-20 | pt.1 | Rio Ave v Sport Lisboa | 8% / 12% / 80% | Sport Lisboa 80% (67%–92%) ★ | Sport Lisboa by 3+ | 0–2 | Jhon Durán 36% |
| 2026-12-20 | pt.1 | Sporting Clube v Académico de | 60% / 21% / 19% | Sporting Clube 60% (42%–77%) | Sporting Clube by 1 | 1–0 | Ricardo Horta 26% |
| 2026-12-20 | pt.1 | Sporting v GD Estoril | 81% / 12% / 7% | Sporting 81% (69%–92%) ★ | Sporting by 3+ | 2–0 | Luis Suárez 54% |
| 2026-12-26 | en.1 | Villa v Leeds United | 46% / 24% / 30% | Villa 46% (32%–60%) | Draw | 1–1 | Nicolas Jackson 30% |
| 2026-12-26 | en.1 | Everton v Sunderland | 49% / 27% / 25% | Everton 49% (35%–63%) | Draw | 1–0 | Timur Tutierov 12% |
| 2026-12-26 | en.1 | Fulham v Brighton & | 32% / 26% / 43% | Brighton & 43% (29%–58%) | Draw | 0–1 | Ibrahim Osman 23% |
| 2026-12-26 | en.1 | Hull City v Liverpool | 22% / 21% / 57% | Liverpool 57% (42%–73%) | Liverpool by 1 | 0–1 | Dominik Szoboszlai 25% |
| 2026-12-26 | en.1 | Ipswich Town v Brentford | 26% / 21% / 54% | Brentford 54% (38%–72%) | Brentford by 1 | 1–2 | – |
| 2026-12-26 | en.1 | Newcastle United v Man City | 30% / 22% / 48% | Man City 48% (33%–65%) | Draw | 1–1 | Erling Haaland 40% |
| 2026-12-26 | en.1 | Tottenham Hotspur v Bournemouth | 37% / 24% / 39% | Bournemouth 39% (25%–55%) | Draw | 1–1 | Álvaro Rodríguez 25% |
| 2026-12-26 | en.2 | Blackburn Rovers v Birmingham City | 36% / 25% / 39% | Birmingham City 39% (26%–55%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Bolton Wanderers v Burnley | 39% / 22% / 39% | Bolton Wanderers 39% (23%–58%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Cardiff City v Millwall | 40% / 22% / 38% | Cardiff City 40% (24%–56%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Charlton Athletic v Southampton | 26% / 24% / 50% | Southampton 50% (36%–66%) | Draw | 0–1 | – |
| 2026-12-26 | en.2 | Lincoln City v West Bromwich | 27% / 24% / 49% | West Bromwich 49% (33%–68%) | Draw | 0–1 | – |
| 2026-12-26 | en.2 | Portsmouth v Watford | 52% / 24% / 25% | Portsmouth 52% (38%–66%) | Portsmouth by 1 | 1–0 | – |
| 2026-12-26 | en.2 | Preston North v Derby County | 43% / 24% / 34% | Preston North 43% (28%–58%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Queens Park v Bristol City | 52% / 23% / 25% | Queens Park 52% (37%–67%) | Queens Park by 1 | 1–0 | – |
| 2026-12-26 | en.2 | Sheffield United v Middlesbrough | 37% / 24% / 39% | Middlesbrough 39% (26%–55%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Stoke City v Wrexham | 39% / 27% / 35% | Stoke City 39% (26%–53%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | West Ham v Norwich City | 58% / 20% / 22% | West Ham 58% (42%–73%) | West Ham by 1 | 2–1 | – |
| 2026-12-26 | en.2 | Wolverhampton Wanderers v Swansea City | 53% / 23% / 24% | Wolverhampton Wanderers 53% (39%–68%) | Wolverhampton Wanderers by 1 | 1–0 | – |
| 2026-12-27 | en.1 | Coventry City v Chelsea | 32% / 21% / 48% | Chelsea 48% (32%–66%) | Draw | 1–2 | – |
| 2026-12-27 | en.1 | Crystal Palace v Arsenal | 15% / 20% / 65% | Arsenal 65% (51%–79%) ★ | Arsenal by 1 | 0–1 | Viktor Gyökeres 41% |
| 2026-12-27 | en.1 | Man Utd v Nottingham Forest | 43% / 23% / 34% | Man Utd 43% (28%–58%) | Draw | 1–1 | Bruno Fernandes 31% |
| 2026-12-27 | pt.1 | Casa Pia v Famalicão | 27% / 27% / 46% | Famalicão 46% (32%–63%) | Draw | 0–1 | – |
| 2026-12-27 | pt.1 | Santa Clara v Estrela da | 51% / 26% / 23% | Santa Clara 51% (36%–66%) | Draw | 1–0 | – |
| 2026-12-27 | pt.1 | CS Marítimo v Sporting Clube | 21% / 22% / 56% | Sporting Clube 56% (37%–76%) | Sporting Clube by 1 | 0–1 | Ricardo Horta 25% |
| 2026-12-27 | pt.1 | Porto v Nacional | 77% / 16% / 8% | Porto 77% (64%–88%) ★ | Porto by 3+ | 2–0 | Samu 33% |
| 2026-12-27 | pt.1 | GD Estoril v Alverca | 43% / 23% / 34% | GD Estoril 43% (26%–60%) | Draw | 1–1 | – |
| 2026-12-27 | pt.1 | Gil Vicente v Arouca | 46% / 25% / 30% | Gil Vicente 46% (31%–61%) | Draw | 1–0 | – |
| 2026-12-27 | pt.1 | Moreirense v Académico de | 36% / 24% / 39% | Académico de 39% (23%–59%) | Draw | 1–1 | – |
| 2026-12-27 | pt.1 | Sport Lisboa v Sporting | 46% / 23% / 31% | Sport Lisboa 46% (31%–61%) | Draw | 1–1 | Luis Suárez 29% |
| 2026-12-27 | pt.1 | Vitória Guimarães v Rio Ave | 58% / 23% / 20% | Vitória Guimarães 58% (42%–73%) | Vitória Guimarães by 1 | 1–0 | – |

### UEFA club-competition scenarios (5,000 minute-by-minute simulations each)

| Match | First goal H / none / A | Favourite wins after conceding first | Favourite trails / trails by 2 | Favourite drops a lead | Likeliest HT/FT | Late winner (level at 75') | Goal in each 15' block |
|---|---|---|---|---|---|---|---|
| Ajax v Getafe | 62% / 8% / 30% | Ajax: 21% | 34% / 9% | 12% | H/H 35%, D/H 20% | 11% | 30% 32% 32% 34% 37% 41% |
| Monaco v L. Red | 91% / 1% / 8% | Monaco: 80% | 9% / 1% | 2% | H/H 81%, D/H 13% | 3% | 50% 54% 54% 55% 60% 65% |
| Atalanta BC v Mjällby | 79% / 4% / 17% | Atalanta BC: 48% | 19% / 3% | 6% | H/H 59%, D/H 20% | 8% | 38% 40% 41% 42% 46% 50% |
| Borac v Riga | 59% / 7% / 34% | Borac: 20% | 39% / 12% | 13% | H/H 34%, D/H 18% | 11% | 32% 35% 35% 36% 40% 44% |
| CSKA Sofia v Thun | 52% / 6% / 43% | CSKA Sofia: 15% | 50% / 21% | 16% | H/H 27%, A/A 19% | 11% | 34% 37% 37% 38% 42% 46% |
| Twente '65 v Kairat Almaty | 76% / 7% / 17% | Twente '65: 35% | 18% / 3% | 6% | H/H 51%, D/H 23% | 8% | 32% 34% 34% 36% 39% 43% |
| Crvena Zvezda v Trabzonspor | 51% / 6% / 43% | Crvena Zvezda: 15% | 51% / 20% | 16% | H/H 26%, A/A 19% | 12% | 33% 36% 36% 37% 41% 45% |
| Inter Escaldes v Aarhus | 35% / 4% / 61% | Aarhus: 27% | 42% / 15% | 14% | A/A 40%, D/A 16% | 11% | 39% 42% 43% 43% 47% 51% |
| Jablonec v Iberia Tbilisi | 79% / 7% / 14% | Jablonec: 39% | 16% / 2% | 6% | H/H 54%, D/H 23% | 8% | 32% 35% 35% 36% 40% 44% |
| KAA Gent v Brann | 52% / 9% / 39% | KAA Gent: 14% | 45% / 16% | 15% | H/H 26%, D/D 17% | 11% | 30% 32% 32% 34% 37% 41% |
| Kauno Žalgiris v Freiburg | 17% / 4% / 78% | Freiburg: 47% | 19% / 3% | 6% | A/A 58%, D/A 21% | 8% | 37% 40% 41% 41% 45% 49% |
| Lugano v Sint-Truidense VV | 50% / 4% / 46% | Lugano: 17% | 56% / 25% | 19% | H/H 25%, A/A 21% | 12% | 38% 41% 42% 43% 47% 51% |
| Midtjylland v Hajduk Split | 72% / 6% / 22% | Midtjylland: 35% | 25% / 5% | 9% | H/H 48%, D/H 21% | 9% | 34% 37% 38% 39% 42% 47% |
| Nordsjælland v KuPS Kuopio | 84% / 4% / 12% | Nordsjælland: 54% | 13% / 2% | 4% | H/H 65%, D/H 19% | 6% | 38% 41% 42% 42% 46% 50% |
| Pafos v Heart of | 52% / 6% / 42% | Pafos: 16% | 49% / 20% | 16% | H/H 27%, A/A 18% | 12% | 33% 36% 36% 37% 41% 45% |
| Panathinaikos v Brighton & | 35% / 8% / 57% | Brighton &: 20% | 39% / 13% | 14% | A/A 32%, D/A 18% | 11% | 31% 33% 34% 35% 39% 42% |
| Sporting Clube v Egnatia | 73% / 5% / 22% | Sporting Clube: 38% | 26% / 5% | 9% | H/H 50%, D/H 20% | 9% | 37% 39% 40% 41% 45% 49% |
| Univ. Craiova v Copenhagen | 43% / 7% / 51% | Copenhagen: 16% | 49% / 20% | 15% | A/A 26%, H/H 19% | 11% | 32% 35% 35% 36% 40% 44% |

★ = high-probability pick (≥60% and the low end of its range ≥45%).

## League offsets (shared by every club from the country in cross-border games)

| Country | Offset | ± |
|---|---|---|
| ENG | +0.49 | 0.03 |
| ESP | +0.34 | 0.03 |
| GER | +0.31 | 0.03 |
| ITA | +0.29 | 0.04 |
| FRA | +0.29 | 0.04 |
| DEN | +0.13 | 0.05 |
| POR | +0.09 | 0.04 |
| BEL | +0.08 | 0.04 |
| NOR | +0.05 | 0.05 |
| NED | +0.01 | 0.04 |
| TUR | -0.01 | 0.04 |
| CRO | -0.02 | 0.06 |

## Strongest clubs (expected goal difference per game vs a zero-rated side)

| Club | Strength | ± |
|---|---|---|
| FC Barcelona | +3.87 | 0.12 |
| Real Madrid CF | +3.16 | 0.13 |
| FC Bayern München | +3.09 | 0.13 |
| Paris Saint-Germain FC | +3.04 | 0.13 |
| Manchester City FC | +2.83 | 0.13 |
| FC Internazionale Milano | +2.68 | 0.13 |
| Arsenal FC | +2.65 | 0.14 |
| Liverpool FC | +2.48 | 0.13 |
| AS Roma | +2.26 | 0.13 |
| Sport Lisboa e Benfica | +2.21 | 0.14 |
| Aston Villa FC | +2.19 | 0.13 |
| Brentford FC | +2.13 | 0.14 |
| AFC Bournemouth | +2.13 | 0.13 |
| Brighton & Hove Albion FC | +2.08 | 0.13 |
| Club Atlético de Madrid | +2.04 | 0.13 |
| Chelsea FC | +2.02 | 0.14 |
| Bayer 04 Leverkusen | +1.98 | 0.13 |
| Como 1907 | +1.94 | 0.13 |
| Sporting Clube de Portugal | +1.91 | 0.14 |
| Newcastle United FC | +1.89 | 0.14 |
