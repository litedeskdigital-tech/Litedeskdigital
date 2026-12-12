# Model report

Generated 2026-12-12. Ratings include results up to 2026-12-10. Parameter set v4 (tuned 2026-12-10).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 39 files, 1874 league results this season, UEFA player stats 2026-27: 2075 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 471 matches: model log loss 0.992, market 0.977 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 674; log loss 0.989 (1.099 = guessing); most-likely outcome right 53%
- High-probability picks: 181, won 72% (they average 71% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.989 over 673 games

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
| 0–20% | 15% | 16% | 426 |
| 20–40% | 27% | 27% | 988 |
| 40–60% | 49% | 48% | 404 |
| 60–80% | 68% | 68% | 174 |
| 80–100% | 86% | 77% | 30 |

## Walk-forward backtest (all history)

all 15140 matches log loss 0.991, accuracy 52%; Champions League 507 matches log loss 0.893, accuracy 60%

## Learning

- Last tuning check 2026-12-10: tuned — calibration slip: last 200 predictions log loss 1.060 vs expected 0.983 (z=2.16)
- Settings: drift 0.00005/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-10 RSC Anderlecht v Hoffenheim (el): Close call: the pick RSC Anderlecht had only 54%; 1-4 was priced at 24%. Ratings moved: RSC Anderlecht attack -0.011, defence -0.047; Hoffenheim attack +0.042, defence +0.011.
- 2026-12-10 Omonia v Celtic (el): Close call: the pick Omonia had only 44%; 2-3 was priced at 33%. Ratings moved: Omonia attack +0.012, defence -0.049; Celtic attack +0.020, defence -0.008.
- 2026-12-10 Olympique Lyonnais v Royale Union (el): Drawn 2-2; the model gave the draw 25% and leaned Olympique Lyonnais (39%). Ratings moved: Olympique Lyonnais attack +0.011, defence -0.013; Royale Union attack +0.012, defence -0.016.
- 2026-12-10 Olympique de v Celta de (el): Drawn 1-1; the model gave the draw 22% and leaned Olympique de (50%). Ratings moved: Olympique de attack -0.012, defence +0.004; Celta de attack -0.004, defence +0.012.
- 2026-12-10 Levski Sofia v Lillestrøm (el): Drawn 3-3; the model gave the draw 31% and leaned Levski Sofia (44%). Ratings moved: Levski Sofia attack +0.086, defence -0.092; Lillestrøm attack +0.134, defence -0.105.
- 2026-12-10 Jagiellonia v Crystal Palace (el): Drawn 2-2; the model gave the draw 25% and leaned Crystal Palace (49%). Ratings moved: Jagiellonia attack +0.028, defence -0.016; Crystal Palace attack +0.008, defence -0.015.
- 2026-12-10 Celje v Olympiakos SFP (el): Drawn 1-1; the model gave the draw 21% and leaned Olympiakos SFP (60%). Ratings moved: Celje attack +0.003, defence +0.016; Olympiakos SFP attack -0.012, defence -0.003.
- 2026-12-10 Bournemouth v Viktoria Plzeň (el): Upset: Bournemouth were 66% to win (high-probability pick); Viktoria Plzeň won 2-3, an outcome priced at 14%. Ratings moved: Bournemouth attack -0.001, defence -0.041; Viktoria Plzeň attack +0.081, defence +0.001.
- 2026-12-10 Sint-Truidense VV v Ajax (ecl): Close call: the pick Ajax had only 43%; 2-0 was priced at 35%. Ratings moved: Sint-Truidense VV attack +0.007, defence +0.029; Ajax attack -0.022, defence -0.006.
- 2026-12-10 Mjällby v Pafos (ecl): Close call: the pick Mjällby had only 38%; 0-1 was priced at 34%. Ratings moved: Mjällby attack -0.048, defence +0.002; Pafos attack -0.001, defence +0.037.
- 2026-12-10 KuPS Kuopio v CSKA Sofia (ecl): Close call: the pick KuPS Kuopio had only 36%; 0-1 was priced at 36%. Ratings moved: KuPS Kuopio attack -0.036, defence +0.000; CSKA Sofia attack -0.000, defence +0.032.
- 2026-12-10 Kairat Almaty v Univ. Craiova (ecl): Close call: the pick Kairat Almaty had only 38%; 0-3 was priced at 34%. Ratings moved: Kairat Almaty attack -0.047, defence -0.069; Univ. Craiova attack +0.060, defence +0.033.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-17 | ecl | Ajax v Getafe | 58% / 23% / 19% | Ajax 58% (44%–72%) | Ajax by 1 | 1–0 | Tolu Arokodare 26% |
| 2026-12-17 | ecl | Monaco v L. Red | 96% / 3% / 1% | Monaco 96% (90%–99%) ★ | Monaco by 3+ | 4–0 | Folarin Balogun 61% |
| 2026-12-17 | ecl | Atalanta BC v Mjällby | 82% / 12% / 6% | Atalanta BC 82% (66%–94%) ★ | Atalanta BC by 3+ | 2–0 | Éderson 33% |
| 2026-12-17 | ecl | Borac v Riga | 55% / 22% / 23% | Borac 55% (33%–77%) | Borac by 1 | 1–0 | Matej Deket 33% |
| 2026-12-17 | ecl | CSKA Sofia v Thun | 45% / 23% / 33% | CSKA Sofia 45% (22%–69%) | Draw | 1–1 | Leandro Godoy 42% |
| 2026-12-17 | ecl | Twente '65 v Kairat Almaty | 77% / 16% / 8% | Twente '65 77% (61%–90%) ★ | Twente '65 by 3+ | 2–0 | Wout Weghorst 36% |
| 2026-12-17 | ecl | Crvena Zvezda v Trabzonspor | 43% / 24% / 34% | Crvena Zvezda 43% (26%–61%) | Draw | 1–1 | Mohamed Salah 28% |
| 2026-12-17 | ecl | Inter Escaldes v Aarhus | 22% / 19% / 59% | Aarhus 59% (36%–84%) | Aarhus by 3+ | 1–2 | Faysal Chouaib 31% |
| 2026-12-17 | ecl | Jablonec v Iberia Tbilisi | 79% / 14% / 6% | Jablonec 79% (61%–94%) ★ | Jablonec by 3+ | 2–0 | Antonín Růsek 29% |
| 2026-12-17 | ecl | KAA Gent v Brann | 45% / 25% / 30% | KAA Gent 45% (29%–63%) | Draw | 1–0 | Niklas Castro 26% |
| 2026-12-17 | ecl | Kauno Žalgiris v Freiburg | 7% / 13% / 80% | Freiburg 80% (63%–93%) ★ | Freiburg by 3+ | 0–2 | Vincenzo Grifo 41% |
| 2026-12-17 | ecl | Lugano v Sint-Truidense VV | 42% / 21% / 37% | Lugano 42% (23%–63%) | Draw | 1–1 | Samed Baždar 24% |
| 2026-12-17 | ecl | Midtjylland v Hajduk Split | 73% / 16% / 11% | Midtjylland 73% (53%–90%) ★ | Midtjylland by 3+ | 2–0 | Mileta Rajovic 29% |
| 2026-12-17 | ecl | Nordsjælland v KuPS Kuopio | 87% / 9% / 3% | Nordsjælland 87% (73%–97%) ★ | Nordsjælland by 3+ | 2–0 | Ibrahim Adel 53% |
| 2026-12-17 | ecl | Pafos v Heart of | 45% / 23% / 32% | Pafos 45% (28%–65%) | Draw | 1–1 | Anderson 22% |
| 2026-12-17 | ecl | Panathinaikos v Brighton & | 24% / 24% / 53% | Brighton & 53% (38%–69%) | Brighton & by 1 | 0–1 | Ibrahim Osman 24% |
| 2026-12-17 | ecl | Sporting Clube v Egnatia | 76% / 15% / 10% | Sporting Clube 76% (59%–90%) ★ | Sporting Clube by 3+ | 2–0 | Ricardo Horta 33% |
| 2026-12-17 | ecl | Univ. Craiova v Copenhagen | 33% / 24% / 44% | Copenhagen 44% (24%–67%) | Draw | 1–1 | Assad Al Hamlawi 25% |
| 2026-12-12 | be.1 | Beveren v Cercle Brugge | 39% / 22% / 39% | Beveren 39% (21%–60%) | Draw | 1–1 | – |
| 2026-12-12 | be.1 | Kortrijk v Lommel | 32% / 25% / 43% | Lommel 43% (26%–65%) | Draw | 1–1 | – |
| 2026-12-12 | be.1 | RAAL La v Royal Antwerp | 38% / 25% / 38% | Royal Antwerp 38% (23%–56%) | Draw | 1–1 | – |
| 2026-12-12 | be.1 | Zulte Waregem v Standard Liège | 45% / 24% / 31% | Zulte Waregem 45% (29%–62%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Köln v Leipzig | 28% / 20% / 52% | Leipzig 52% (36%–69%) | Leipzig by 1 | 1–2 | Antonio Nusa 26% |
| 2026-12-12 | de.1 | Dortmund v Augsburg | 66% / 18% / 16% | Dortmund 66% (52%–80%) ★ | Dortmund by 3+ | 2–0 | Serhou Guirassy 48% |
| 2026-12-12 | de.1 | Borussia Mönchengladbach v Eintracht Frankfurt | 40% / 20% / 39% | Borussia Mönchengladbach 40% (24%–57%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Paderborn v Elversberg | 47% / 20% / 33% | Paderborn 47% (24%–70%) | Draw | 1–1 | – |
| 2026-12-12 | de.1 | Stuttgart v Union Berlin | 68% / 17% / 15% | Stuttgart 68% (53%–82%) ★ | Stuttgart by 3+ | 2–0 | Ermedin Demirović 33% |
| 2026-12-12 | en.1 | Fulham v Brentford | 36% / 25% / 40% | Brentford 40% (26%–56%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Ipswich Town v Newcastle United | 31% / 22% / 48% | Newcastle United 48% (32%–65%) | Draw | 1–1 | – |
| 2026-12-12 | en.1 | Liverpool v Leeds United | 50% / 23% / 27% | Liverpool 50% (35%–65%) | Liverpool by 1 | 1–1 | Dominik Szoboszlai 23% |
| 2026-12-12 | en.1 | Man City v Chelsea | 62% / 19% / 20% | Man City 62% (46%–76%) ★ | Man City by 1 | 2–1 | Erling Haaland 47% |
| 2026-12-12 | en.2 | Blackburn Rovers v Derby County | 46% / 25% / 30% | Blackburn Rovers 46% (32%–60%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Cardiff City v Southampton | 28% / 20% / 52% | Southampton 52% (36%–71%) | Southampton by 1 | 1–2 | – |
| 2026-12-12 | en.2 | Charlton Athletic v Swansea City | 32% / 25% / 43% | Swansea City 43% (29%–59%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Portsmouth v Birmingham City | 38% / 25% / 37% | Portsmouth 38% (24%–52%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Preston North v Middlesbrough | 25% / 23% / 52% | Middlesbrough 52% (38%–68%) | Middlesbrough by 1 | 0–1 | – |
| 2026-12-12 | en.2 | Queens Park v Watford | 58% / 21% / 21% | Queens Park 58% (43%–73%) | Queens Park by 1 | 1–0 | – |
| 2026-12-12 | en.2 | Sheffield United v Burnley | 48% / 23% / 29% | Sheffield United 48% (33%–63%) | Draw | 1–1 | – |
| 2026-12-12 | en.2 | Stoke City v West Bromwich | 34% / 27% / 39% | West Bromwich 39% (27%–55%) | Draw | 0–1 | – |
| 2026-12-12 | en.2 | West Ham v Bristol City | 67% / 18% / 15% | West Ham 67% (52%–81%) ★ | West Ham by 3+ | 2–0 | – |
| 2026-12-12 | en.2 | Wolverhampton Wanderers v Millwall | 52% / 24% / 24% | Wolverhampton Wanderers 52% (37%–66%) | Wolverhampton Wanderers by 1 | 1–0 | – |
| 2026-12-12 | en.3 | Bradford City v Wimbledon | 55% / 25% / 20% | Bradford City 55% (41%–70%) | Bradford City by 1 | 1–0 | – |
| 2026-12-12 | en.3 | Burton Albion v Reading | 31% / 25% / 45% | Reading 45% (31%–61%) | Draw | 1–1 | – |
| 2026-12-12 | en.3 | Doncaster Rovers v Bromley | 55% / 23% / 23% | Doncaster Rovers 55% (37%–72%) | Doncaster Rovers by 1 | 1–0 | – |
| 2026-12-12 | en.3 | Huddersfield Town v Leyton Orient | 56% / 21% / 23% | Huddersfield Town 56% (40%–71%) | Huddersfield Town by 1 | 1–1 | – |
| 2026-12-12 | en.3 | Luton Town v Wigan Athletic | 56% / 23% / 22% | Luton Town 56% (41%–71%) | Luton Town by 1 | 1–0 | – |
| 2026-12-12 | en.3 | Mansfield Town v Wycombe Wanderers | 42% / 23% / 35% | Mansfield Town 42% (27%–58%) | Draw | 1–1 | – |
| 2026-12-12 | en.3 | Milton Keynes v Cambridge United | 52% / 22% / 27% | Milton Keynes 52% (33%–71%) | Milton Keynes by 1 | 1–1 | – |
| 2026-12-12 | en.3 | Notts County v Plymouth Argyle | 35% / 25% / 40% | Plymouth Argyle 40% (24%–60%) | Draw | 1–1 | – |
| 2026-12-12 | en.3 | Oxford United v Blackpool | 60% / 21% / 19% | Oxford United 60% (45%–75%) ★ | Oxford United by 1 | 1–0 | – |
| 2026-12-12 | en.3 | Peterborough United v Barnsley | 48% / 21% / 32% | Peterborough United 48% (32%–64%) | Draw | 2–1 | – |
| 2026-12-12 | en.3 | Stevenage v Stockport County | 29% / 28% / 44% | Stockport County 44% (31%–60%) | Draw | 0–1 | – |
| 2026-12-12 | es.1 | Levante v Deportivo Alavés | 40% / 24% / 36% | Levante 40% (25%–56%) | Draw | 1–1 | – |
| 2026-12-12 | es.1 | Málaga v Barça | 6% / 9% / 85% | Barça 85% (69%–96%) ★ | Barça by 3+ | 0–3 | Anthony Gordon 57% |
| 2026-12-12 | es.1 | Betis v Real Racing | 66% / 16% / 18% | Betis 66% (47%–83%) ★ | Betis by 3+ | 2–1 | Abde Ezzalzouli 34% |
| 2026-12-12 | es.1 | Villarreal v Rayo Vallecano | 58% / 21% / 21% | Villarreal 58% (43%–73%) | Villarreal by 1 | 1–0 | Georges Mikautadze 24% |
| 2026-12-12 | fr.1 | Angers SCO v Strasbourg Alsace | 26% / 23% / 52% | Strasbourg Alsace 52% (36%–69%) | Strasbourg Alsace by 1 | 0–1 | – |
| 2026-12-12 | fr.1 | Le Havre v Le Mans | 34% / 23% / 43% | Le Mans 43% (26%–63%) | Draw | 1–1 | – |
| 2026-12-12 | fr.1 | OGC Nice v Lens | 32% / 23% / 45% | Lens 45% (30%–62%) | Draw | 1–1 | Florian Thauvin 26% |
| 2026-12-12 | fr.1 | PSG v Paris | 74% / 15% / 11% | PSG 74% (59%–86%) ★ | PSG by 3+ | 2–0 | Ousmane Dembélé 40% |
| 2026-12-12 | fr.1 | Stade Brestois v ES Troyes | 54% / 21% / 25% | Stade Brestois 54% (34%–73%) | Stade Brestois by 1 | 1–1 | – |
| 2026-12-12 | gr.1 | Iraklis v Aris Saloniki | 35% / 27% / 39% | Aris Saloniki 39% (22%–59%) | Draw | 0–1 | – |
| 2026-12-12 | gr.1 | Kalamata v Panetolikos | 62% / 21% / 17% | Kalamata 62% (43%–80%) | Kalamata by 1 | 1–0 | – |
| 2026-12-12 | gr.1 | Levadiakos v Asteras Tripolis | 57% / 23% / 21% | Levadiakos 57% (41%–73%) | Levadiakos by 1 | 1–0 | – |
| 2026-12-12 | it.1 | Cagliari Calcio v Venezia | 44% / 25% / 31% | Cagliari Calcio 44% (28%–61%) | Draw | 1–0 | – |
| 2026-12-12 | it.1 | Como v Bologna | 58% / 22% / 20% | Como 58% (44%–73%) | Como by 1 | 1–0 | Tasos Douvikas 34% |
| 2026-12-12 | it.1 | US Lecce v US Sassuolo | 36% / 25% / 39% | US Sassuolo 39% (26%–57%) | Draw | 1–1 | – |
| 2026-12-12 | nl.1 | Utrecht v Fortuna Sittard | 54% / 21% / 25% | Utrecht 54% (38%–70%) | Utrecht by 1 | 1–1 | – |
| 2026-12-12 | nl.1 | PEC Zwolle v SBV Excelsior | 40% / 23% / 37% | PEC Zwolle 40% (25%–56%) | Draw | 1–1 | – |
| 2026-12-12 | nl.1 | Heerenveen v Go Ahead | 51% / 21% / 28% | Heerenveen 51% (35%–68%) | Heerenveen by 1 | 1–1 | – |
| 2026-12-12 | pt.1 | CS Marítimo v Rio Ave | 50% / 23% / 27% | CS Marítimo 50% (31%–71%) | Draw | 1–0 | – |
| 2026-12-12 | pt.1 | GD Estoril v Santa Clara | 35% / 26% / 40% | Santa Clara 40% (26%–57%) | Draw | 1–1 | – |
| 2026-12-12 | pt.1 | Gil Vicente v Sporting | 19% / 23% / 59% | Sporting 59% (44%–74%) | Sporting by 1 | 0–1 | Luis Suárez 37% |
| 2026-12-12 | sco.1 | Dundee United v St. Mirren | 53% / 22% / 25% | Dundee United 53% (37%–70%) | Dundee United by 1 | 1–1 | – |
| 2026-12-12 | sco.1 | Falkirk v Aberdeen | 52% / 24% / 24% | Falkirk 52% (36%–69%) | Falkirk by 1 | 1–0 | – |
| 2026-12-12 | sco.1 | Kilmarnock v Dundee | 49% / 21% / 29% | Kilmarnock 49% (33%–67%) | Kilmarnock by 1 | 1–1 | – |
| 2026-12-12 | tr.1 | Alanyaspor v Samsunspor | 43% / 24% / 33% | Alanyaspor 43% (28%–59%) | Draw | 1–1 | – |
| 2026-12-12 | tr.1 | Erzurumspor v Kasımpaşa | 34% / 24% / 41% | Kasımpaşa 41% (24%–62%) | Draw | 1–1 | – |
| 2026-12-12 | tr.1 | Eyüpspor v Galatasaray | 11% / 15% / 73% | Galatasaray 73% (59%–87%) ★ | Galatasaray by 3+ | 0–2 | Victor Osimhen 36% |
| 2026-12-13 | be.1 | Brugge v KVC Westerlo | 84% / 9% / 7% | Brugge 84% (71%–94%) ★ | Brugge by 3+ | 3–0 | Nicolò Tresoldi 67% |
| 2026-12-13 | be.1 | KAA Gent v Sint-Truidense VV | 42% / 24% / 34% | KAA Gent 42% (28%–57%) | Draw | 1–1 | Samed Baždar 20% |
| 2026-12-13 | be.1 | Mechelen v Royale Union | 15% / 19% / 66% | Royale Union 66% (51%–82%) ★ | Royale Union by 1 | 0–2 | Guilherme Smith 33% |
| 2026-12-13 | be.1 | RSC Anderlecht v Sporting Charleroi | 56% / 22% / 22% | RSC Anderlecht 56% (41%–71%) | RSC Anderlecht by 1 | 1–0 | Mihajlo Cvetković 28% |
| 2026-12-13 | de.1 | FSV Mainz v Freiburg | 41% / 23% / 37% | FSV Mainz 41% (26%–56%) | Draw | 1–1 | Vincenzo Grifo 26% |
| 2026-12-13 | de.1 | Werder Bremen v Bayer Leverkusen | 24% / 21% / 56% | Bayer Leverkusen 56% (40%–73%) | Bayer Leverkusen by 1 | 1–2 | Patrik Schick 33% |
| 2026-12-13 | de.1 | Hoffenheim v Bayern | 17% / 15% / 68% | Bayern 68% (52%–84%) ★ | Bayern by 3+ | 1–2 | Harry Kane 50% |
| 2026-12-13 | en.1 | Arsenal v Bournemouth | 59% / 23% / 19% | Arsenal 59% (45%–72%) | Arsenal by 1 | 1–0 | Viktor Gyökeres 37% |
| 2026-12-13 | en.1 | Brighton & v Everton | 53% / 24% / 23% | Brighton & 53% (39%–68%) | Brighton & by 1 | 1–0 | Ibrahim Osman 27% |
| 2026-12-13 | en.1 | Coventry City v Villa | 30% / 22% / 48% | Villa 48% (34%–65%) | Draw | 1–1 | Nicolas Jackson 35% |
| 2026-12-13 | en.1 | Crystal Palace v Man Utd | 35% / 22% / 43% | Man Utd 43% (29%–60%) | Draw | 1–1 | Bruno Fernandes 33% |
| 2026-12-13 | en.1 | Sunderland v Nottingham Forest | 29% / 28% / 43% | Nottingham Forest 43% (31%–58%) | Draw | 0–1 | Timur Tutierov 13% |
| 2026-12-13 | en.2 | Lincoln City v Norwich City | 28% / 22% / 51% | Norwich City 51% (33%–70%) | Norwich City by 1 | 1–1 | – |
| 2026-12-13 | es.1 | Atlético v Valencia | 68% / 19% / 14% | Atlético 68% (54%–81%) ★ | Atlético by 1 | 1–0 | Julián Alvarez 45% |
| 2026-12-13 | es.1 | Deportivo La v Athletic Club | 36% / 25% / 39% | Athletic Club 39% (23%–59%) | Draw | 1–1 | – |
| 2026-12-13 | es.1 | Real Madrid v CA Osasuna | 82% / 11% / 7% | Real Madrid 82% (70%–92%) ★ | Real Madrid by 3+ | 2–0 | Kylian Mbappé 70% |
| 2026-12-13 | es.1 | Real Sociedad v Getafe | 58% / 22% / 20% | Real Sociedad 58% (44%–73%) | Real Sociedad by 1 | 1–0 | Orri Óskarsson 23% |
| 2026-12-13 | fr.1 | Lorient v Lille | 34% / 27% / 39% | Lille 39% (26%–54%) | Draw | 0–1 | Ayase Ueda 21% |
| 2026-12-13 | fr.1 | Olympique Lyonnais v Olympique de | 48% / 22% / 31% | Olympique Lyonnais 48% (33%–63%) | Draw | 1–1 | Corentin Tolisso 28% |
| 2026-12-13 | fr.1 | Stade Rennais v Monaco | 38% / 21% / 42% | Monaco 42% (27%–60%) | Draw | 1–1 | Folarin Balogun 33% |
| 2026-12-13 | gr.1 | AEK Athen v Volos NFC | 82% / 12% / 6% | AEK Athen 82% (70%–92%) ★ | AEK Athen by 3+ | 2–0 | Luka Jović 36% |
| 2026-12-13 | gr.1 | Atromitos v Olympiakos SFP | 17% / 24% / 59% | Olympiakos SFP 59% (45%–75%) | Olympiakos SFP by 1 | 0–1 | João Silva 23% |
| 2026-12-13 | gr.1 | PAOK Saloniki v Panathinaikos | 44% / 23% / 33% | PAOK Saloniki 44% (30%–60%) | Draw | 1–1 | Elmin Rastoder 21% |
| 2026-12-13 | it.1 | Inter v Torino | 78% / 13% / 9% | Inter 78% (64%–89%) ★ | Inter by 3+ | 2–0 | Lautaro Martínez 35% |
| 2026-12-13 | it.1 | Parma Calcio v ACF Fiorentina | 30% / 25% / 45% | ACF Fiorentina 45% (31%–62%) | Draw | 0–1 | – |
| 2026-12-13 | it.1 | SS Lazio v Roma | 29% / 23% / 48% | Roma 48% (33%–65%) | Draw | 1–1 | Donyell Malen 33% |
| 2026-12-13 | it.1 | Napoli v Milan | 41% / 24% / 35% | Napoli 41% (27%–56%) | Draw | 1–1 | Rasmus Højlund 25% |
| 2026-12-13 | nl.1 | Ajax v Cambuur-Leeuwarden | 72% / 14% / 14% | Ajax 72% (54%–87%) ★ | Ajax by 3+ | 2–1 | Tolu Arokodare 38% |
| 2026-12-13 | nl.1 | AZ v NEC | 54% / 19% / 26% | AZ 54% (39%–70%) | AZ by 1 | 2–1 | Mexx Meerdink 37% |
| 2026-12-13 | nl.1 | Groningen v Feyenoord | 29% / 20% / 51% | Feyenoord 51% (35%–68%) | Feyenoord by 1 | 1–2 | Anis Hadj Moussa 19% |
| 2026-12-13 | nl.1 | PSV v Telstar | 82% / 11% / 8% | PSV 82% (69%–92%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 31% |
| 2026-12-13 | nl.1 | Willem II v ADO Den | 34% / 22% / 44% | ADO Den 44% (26%–65%) | Draw | 1–1 | – |
| 2026-12-13 | pt.1 | Casa Pia v Nacional | 38% / 27% / 35% | Casa Pia 38% (25%–53%) | Draw | 1–0 | – |
| 2026-12-13 | pt.1 | Porto v Estrela da | 79% / 14% / 7% | Porto 79% (67%–90%) ★ | Porto by 3+ | 2–0 | Samu 35% |
| 2026-12-13 | pt.1 | Moreirense v Famalicão | 30% / 27% / 43% | Famalicão 43% (29%–59%) | Draw | 0–1 | – |
| 2026-12-13 | pt.1 | Vitória Guimarães v Alverca | 48% / 25% / 28% | Vitória Guimarães 48% (32%–63%) | Draw | 1–0 | – |
| 2026-12-13 | sco.1 | Heart of v Motherwell | 57% / 20% / 23% | Heart of 57% (41%–73%) | Heart of by 1 | 2–1 | Sabah Kerjota 19% |
| 2026-12-13 | tr.1 | Çaykur Rizespor v İstanbul Başakşehir | 40% / 22% / 38% | Çaykur Rizespor 40% (24%–57%) | Draw | 1–1 | – |
| 2026-12-13 | tr.1 | Fenerbahçe v Trabzonspor | 58% / 20% / 22% | Fenerbahçe 58% (43%–73%) | Fenerbahçe by 1 | 2–1 | Mason Greenwood 32% |
| 2026-12-13 | tr.1 | Göztepe v Konyaspor | 55% / 23% / 22% | Göztepe 55% (40%–71%) | Göztepe by 1 | 1–0 | – |
| 2026-12-13 | tr.1 | Kocaelispor v Gençlerbirliği | 49% / 28% / 23% | Kocaelispor 49% (34%–65%) | Draw | 1–0 | – |
| 2026-12-14 | en.1 | Hull City v Tottenham Hotspur | 30% / 24% / 47% | Tottenham Hotspur 47% (33%–63%) | Draw | 1–1 | – |
| 2026-12-14 | es.1 | Espanyol de v Celta de | 39% / 26% / 34% | Espanyol de 39% (27%–53%) | Draw | 1–1 | Pablo Durán 15% |
| 2026-12-14 | gr.1 | AE Kifisias v OFI Heraklion | 40% / 23% / 38% | AE Kifisias 40% (24%–56%) | Draw | 1–1 | Taxiarchis Fountas 41% |
| 2026-12-14 | it.1 | Atalanta BC v Genoa CFC | 56% / 22% / 22% | Atalanta BC 56% (41%–71%) | Atalanta BC by 1 | 1–0 | Éderson 23% |
| 2026-12-14 | it.1 | Juventus v Monza | 74% / 15% / 11% | Juventus 74% (59%–87%) ★ | Juventus by 3+ | 2–0 | Randal Kolo Muani 38% |
| 2026-12-14 | pt.1 | Sport Lisboa v Sporting Clube | 61% / 21% / 18% | Sport Lisboa 61% (47%–75%) ★ | Sport Lisboa by 1 | 1–0 | Jhon Durán 26% |
| 2026-12-14 | tr.1 | Gaziantep v Beşiktaş | 21% / 20% / 59% | Beşiktaş 59% (43%–75%) | Beşiktaş by 1 | 0–1 | Hyeongyu Oh 24% |
| 2026-12-18 | en.2 | West Bromwich v Sheffield United | 49% / 24% / 28% | West Bromwich 49% (34%–63%) | Draw | 1–0 | – |
| 2026-12-18 | nl.1 | Telstar v Willem II | 59% / 20% / 21% | Telstar 59% (41%–76%) | Telstar by 1 | 1–0 | – |
| 2026-12-19 | de.1 | Union Berlin v Hoffenheim | 30% / 21% / 49% | Hoffenheim 49% (34%–67%) | Hoffenheim by 1 | 1–1 | Fisnik Asllani 32% |
| 2026-12-19 | de.1 | FSV Mainz v Köln | 52% / 22% / 26% | FSV Mainz 52% (36%–68%) | FSV Mainz by 1 | 1–1 | – |
| 2026-12-19 | de.1 | Bayer Leverkusen v Eintracht Frankfurt | 69% / 16% / 16% | Bayer Leverkusen 69% (53%–83%) ★ | Bayer Leverkusen by 3+ | 2–1 | Patrik Schick 41% |
| 2026-12-19 | de.1 | Augsburg v Paderborn | 47% / 21% / 32% | Augsburg 47% (27%–67%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Bayern v Werder Bremen | 84% / 9% / 7% | Bayern 84% (72%–94%) ★ | Bayern by 3+ | 3–0 | Harry Kane 56% |
| 2026-12-19 | de.1 | Schalke v Borussia Mönchengladbach | 40% / 23% / 37% | Schalke 40% (22%–60%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Leipzig v Dortmund | 41% / 22% / 37% | Leipzig 41% (26%–57%) | Draw | 1–1 | Serhou Guirassy 36% |
| 2026-12-19 | de.1 | Freiburg v Stuttgart | 46% / 21% / 33% | Freiburg 46% (31%–61%) | Draw | 1–1 | Vincenzo Grifo 31% |
| 2026-12-19 | de.1 | Elversberg v Hamburger | 54% / 20% / 26% | Elversberg 54% (34%–75%) | Elversberg by 1 | 2–1 | – |
| 2026-12-19 | en.1 | Bournemouth v Coventry City | 62% / 19% / 20% | Bournemouth 62% (46%–77%) ★ | Bournemouth by 1 | 2–1 | Álvaro Rodríguez 36% |
| 2026-12-19 | en.1 | Arsenal v Man Utd | 67% / 19% / 14% | Arsenal 67% (53%–80%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 43% |
| 2026-12-19 | en.1 | Brentford v Newcastle United | 49% / 22% / 29% | Brentford 49% (33%–65%) | Draw | 1–1 | – |
| 2026-12-19 | en.1 | Brighton & v Ipswich Town | 66% / 18% / 16% | Brighton & 66% (51%–80%) ★ | Brighton & by 3+ | 2–0 | Ibrahim Osman 35% |
| 2026-12-19 | en.1 | Chelsea v Villa | 40% / 23% / 37% | Chelsea 40% (26%–56%) | Draw | 1–1 | Nicolas Jackson 30% |
| 2026-12-19 | en.1 | Leeds United v Fulham | 49% / 25% / 26% | Leeds United 49% (35%–64%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Liverpool v Tottenham Hotspur | 56% / 21% / 23% | Liverpool 56% (41%–70%) | Liverpool by 1 | 1–0 | Dominik Szoboszlai 25% |
| 2026-12-19 | en.1 | Man City v Hull City | 76% / 14% / 10% | Man City 76% (63%–88%) ★ | Man City by 3+ | 2–0 | Erling Haaland 53% |
| 2026-12-19 | en.1 | Nottingham Forest v Everton | 45% / 26% / 28% | Nottingham Forest 45% (32%–60%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Sunderland v Crystal Palace | 39% / 26% / 35% | Sunderland 39% (26%–53%) | Draw | 1–1 | Jean-Philippe Mateta 18% |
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
| 2026-12-20 | es.1 | Getafe v Levante | 38% / 27% / 35% | Getafe 38% (25%–52%) | Draw | 1–1 | Ramón Terrats 14% |
| 2026-12-20 | es.1 | Rayo Vallecano v Málaga | 60% / 21% / 19% | Rayo Vallecano 60% (42%–78%) | Rayo Vallecano by 1 | 1–0 | – |
| 2026-12-20 | es.1 | Celta de v Atlético | 28% / 24% / 49% | Atlético 49% (35%–64%) | Draw | 0–1 | Julián Alvarez 37% |
| 2026-12-20 | es.1 | Deportivo La v Real Madrid | 16% / 18% / 66% | Real Madrid 66% (48%–84%) ★ | Real Madrid by 3+ | 0–2 | Kylian Mbappé 60% |
| 2026-12-20 | es.1 | Sevilla v Real Racing | 56% / 19% / 25% | Sevilla 56% (36%–76%) | Sevilla by 1 | 2–1 | – |
| 2026-12-20 | es.1 | Valencia v Espanyol de | 44% / 27% / 29% | Valencia 44% (31%–59%) | Draw | 1–0 | – |
| 2026-12-20 | it.1 | Milan v Como | 36% / 24% / 40% | Como 40% (26%–56%) | Draw | 1–1 | Tasos Douvikas 28% |
| 2026-12-20 | it.1 | ACF Fiorentina v Bologna | 38% / 24% / 38% | ACF Fiorentina 38% (24%–54%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Roma v Juventus | 46% / 24% / 30% | Roma 46% (32%–61%) | Draw | 1–1 | Donyell Malen 32% |
| 2026-12-20 | it.1 | Atalanta BC v Napoli | 38% / 24% / 38% | Atalanta BC 38% (25%–53%) | Draw | 1–1 | Rasmus Højlund 25% |
| 2026-12-20 | it.1 | Frosinone Calcio v SS Lazio | 33% / 20% / 46% | SS Lazio 46% (28%–68%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Genoa CFC v Udinese Calcio | 44% / 25% / 31% | Genoa CFC 44% (30%–60%) | Draw | 1–0 | – |
| 2026-12-20 | it.1 | Torino v Cagliari Calcio | 44% / 25% / 31% | Torino 44% (30%–60%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | US Lecce v Inter | 10% / 15% / 75% | Inter 75% (61%–88%) ★ | Inter by 3+ | 0–2 | Lautaro Martínez 32% |
| 2026-12-20 | it.1 | US Sassuolo v Parma Calcio | 46% / 24% / 30% | US Sassuolo 46% (31%–62%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Venezia v Monza | 42% / 24% / 34% | Venezia 42% (24%–61%) | Draw | 1–1 | – |
| 2026-12-20 | nl.1 | Feyenoord v Twente '65 | 45% / 22% / 33% | Feyenoord 45% (31%–61%) | Draw | 1–1 | Wout Weghorst 25% |
| 2026-12-20 | nl.1 | Go Ahead v Ajax | 25% / 19% / 56% | Ajax 56% (40%–73%) | Ajax by 1 | 1–2 | Tolu Arokodare 30% |
| 2026-12-20 | nl.1 | NEC v ADO Den | 65% / 17% / 19% | NEC 65% (46%–82%) ★ | NEC by 3+ | 2–1 | Bryan Linssen 49% |
| 2026-12-20 | nl.1 | PSV v PEC Zwolle | 85% / 9% / 6% | PSV 85% (74%–94%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 32% |
| 2026-12-20 | nl.1 | Cambuur-Leeuwarden v Groningen | 43% / 20% / 37% | Cambuur-Leeuwarden 43% (25%–64%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Nacional v Moreirense | 41% / 27% / 32% | Nacional 41% (27%–56%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Santa Clara v Vitória Guimarães | 41% / 29% / 30% | Santa Clara 41% (28%–56%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Estrela da v CS Marítimo | 43% / 24% / 34% | Estrela da 43% (24%–62%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Alverca v Gil Vicente | 36% / 26% / 37% | Gil Vicente 37% (23%–54%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Arouca v Casa Pia | 55% / 23% / 23% | Arouca 55% (39%–70%) | Arouca by 1 | 1–0 | – |
| 2026-12-20 | pt.1 | Famalicão v Porto | 20% / 25% / 55% | Porto 55% (40%–71%) | Porto by 1 | 0–1 | Samu 23% |
| 2026-12-20 | pt.1 | Rio Ave v Sport Lisboa | 8% / 13% / 80% | Sport Lisboa 80% (67%–92%) ★ | Sport Lisboa by 3+ | 0–2 | Jhon Durán 36% |
| 2026-12-20 | pt.1 | Sporting Clube v Académico de | 61% / 21% / 18% | Sporting Clube 61% (43%–78%) | Sporting Clube by 1 | 1–0 | Ricardo Horta 26% |
| 2026-12-20 | pt.1 | Sporting v GD Estoril | 81% / 12% / 7% | Sporting 81% (69%–92%) ★ | Sporting by 3+ | 2–0 | Luis Suárez 54% |

### UEFA club-competition scenarios (5,000 minute-by-minute simulations each)

| Match | First goal H / none / A | Favourite wins after conceding first | Favourite trails / trails by 2 | Favourite drops a lead | Likeliest HT/FT | Late winner (level at 75') | Goal in each 15' block |
|---|---|---|---|---|---|---|---|
| Ajax v Getafe | 62% / 8% / 30% | Ajax: 21% | 34% / 9% | 12% | H/H 35%, D/H 20% | 11% | 30% 32% 32% 34% 37% 41% |
| Monaco v L. Red | 91% / 1% / 8% | Monaco: 80% | 8% / 1% | 2% | H/H 81%, D/H 13% | 3% | 50% 54% 54% 55% 60% 65% |
| Atalanta BC v Mjällby | 78% / 4% / 17% | Atalanta BC: 46% | 19% / 3% | 6% | H/H 58%, D/H 20% | 8% | 37% 40% 41% 41% 46% 49% |
| Borac v Riga | 59% / 7% / 34% | Borac: 20% | 39% / 12% | 13% | H/H 34%, D/H 18% | 11% | 32% 35% 35% 36% 40% 44% |
| CSKA Sofia v Thun | 52% / 6% / 43% | CSKA Sofia: 16% | 50% / 21% | 16% | H/H 27%, A/A 19% | 11% | 34% 37% 37% 38% 42% 46% |
| Twente '65 v Kairat Almaty | 76% / 7% / 17% | Twente '65: 35% | 18% / 3% | 6% | H/H 51%, D/H 23% | 8% | 32% 34% 34% 36% 39% 43% |
| Crvena Zvezda v Trabzonspor | 51% / 6% / 43% | Crvena Zvezda: 15% | 51% / 21% | 16% | H/H 26%, A/A 19% | 11% | 33% 36% 36% 37% 41% 45% |
| Inter Escaldes v Aarhus | 35% / 4% / 61% | Aarhus: 27% | 42% / 15% | 14% | A/A 40%, D/A 16% | 11% | 39% 42% 43% 43% 47% 51% |
| Jablonec v Iberia Tbilisi | 79% / 7% / 14% | Jablonec: 39% | 16% / 2% | 6% | H/H 54%, D/H 23% | 8% | 32% 35% 35% 36% 40% 44% |
| KAA Gent v Brann | 52% / 9% / 39% | KAA Gent: 14% | 45% / 16% | 15% | H/H 26%, D/D 17% | 11% | 30% 32% 32% 34% 37% 41% |
| Kauno Žalgiris v Freiburg | 18% / 5% / 78% | Freiburg: 45% | 20% / 4% | 6% | A/A 57%, D/A 21% | 8% | 36% 40% 40% 41% 45% 49% |
| Lugano v Sint-Truidense VV | 51% / 4% / 46% | Lugano: 17% | 56% / 25% | 19% | H/H 26%, A/A 21% | 12% | 38% 41% 42% 42% 47% 51% |
| Midtjylland v Hajduk Split | 72% / 6% / 22% | Midtjylland: 35% | 25% / 5% | 9% | H/H 48%, D/H 21% | 9% | 34% 37% 38% 39% 42% 47% |
| Nordsjælland v KuPS Kuopio | 84% / 4% / 12% | Nordsjælland: 54% | 13% / 2% | 4% | H/H 65%, D/H 19% | 6% | 38% 41% 42% 42% 46% 50% |
| Pafos v Heart of | 53% / 6% / 42% | Pafos: 17% | 49% / 19% | 16% | H/H 27%, A/A 18% | 12% | 33% 36% 36% 37% 41% 45% |
| Panathinaikos v Brighton & | 35% / 8% / 57% | Brighton &: 20% | 39% / 13% | 13% | A/A 32%, D/A 18% | 11% | 31% 33% 34% 35% 38% 42% |
| Sporting Clube v Egnatia | 74% / 5% / 22% | Sporting Clube: 38% | 25% / 5% | 9% | H/H 51%, D/H 21% | 9% | 36% 39% 40% 40% 45% 48% |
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
| FC Barcelona | +3.80 | 0.12 |
| FC Bayern München | +3.20 | 0.13 |
| Real Madrid CF | +3.10 | 0.13 |
| Paris Saint-Germain FC | +3.03 | 0.13 |
| Manchester City FC | +2.80 | 0.13 |
| FC Internazionale Milano | +2.69 | 0.13 |
| Arsenal FC | +2.55 | 0.14 |
| Liverpool FC | +2.49 | 0.13 |
| AS Roma | +2.28 | 0.13 |
| Sport Lisboa e Benfica | +2.15 | 0.14 |
| AFC Bournemouth | +2.13 | 0.13 |
| Brentford FC | +2.09 | 0.14 |
| Club Atlético de Madrid | +2.07 | 0.13 |
| Aston Villa FC | +2.06 | 0.13 |
| Brighton & Hove Albion FC | +2.05 | 0.13 |
| Chelsea FC | +1.97 | 0.14 |
| Como 1907 | +1.95 | 0.14 |
| Bayer 04 Leverkusen | +1.94 | 0.13 |
| Juventus FC | +1.92 | 0.14 |
| Club Brugge KV | +1.89 | 0.13 |
