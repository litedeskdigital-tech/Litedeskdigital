# Model report

Generated 2026-12-19. Ratings include results up to 2026-12-17. Parameter set v4 (tuned 2026-12-10).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 39 files, 2002 league results this season, UEFA player stats 2026-27: 2086 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 591 matches: model log loss 0.992, market 0.978 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 812; log loss 0.986 (1.099 = guessing); most-likely outcome right 53%
- High-probability picks: 211, won 73% (they average 72% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.985 over 811 games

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
| 0–20% | 15% | 16% | 489 |
| 20–40% | 27% | 28% | 1218 |
| 40–60% | 49% | 47% | 493 |
| 60–80% | 68% | 68% | 198 |
| 80–100% | 85% | 82% | 38 |

## Walk-forward backtest (all history)

all 15286 matches log loss 0.991, accuracy 52%; Champions League 507 matches log loss 0.893, accuracy 60%

## Learning

- Last tuning check 2026-12-10: tuned — calibration slip: last 200 predictions log loss 1.060 vs expected 0.983 (z=2.16)
- Settings: drift 0.00005/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-17 Panathinaikos v Brighton & (ecl): Drawn 1-1; the model gave the draw 24% and leaned Brighton & (53%). Ratings moved: Panathinaikos attack +0.000, defence +0.011; Brighton & attack -0.009, defence -0.000.
- 2026-12-17 Pafos v Heart of (ecl): Close call: the pick Pafos had only 50%; 0-2 was priced at 27%. Ratings moved: Pafos attack -0.052, defence -0.023; Heart of attack +0.011, defence +0.025.
- 2026-12-17 Midtjylland v Hajduk Split (ecl): Drawn 0-0; the model gave the draw 20% and leaned Midtjylland (65%). Ratings moved: Midtjylland attack -0.051, defence +0.022; Hajduk Split attack -0.026, defence +0.087.
- 2026-12-17 Inter Escaldes v Aarhus (ecl): Drawn 0-0; the model gave the draw 19% and leaned Aarhus (55%). Ratings moved: Inter Escaldes attack -0.045, defence +0.059; Aarhus attack -0.085, defence +0.043.
- 2026-12-17 Borac v Riga (ecl): Close call: the pick Borac had only 49%; 0-6 was priced at 27%. Ratings moved: Borac attack -0.061, defence -0.159; Riga attack +0.181, defence +0.053.
- 2026-12-17 Ajax v Getafe (ecl): Close call: the pick Ajax had only 55%; 1-2 was priced at 21%. Ratings moved: Ajax attack -0.008, defence -0.019; Getafe attack +0.023, defence +0.012.
- 2026-12-15 Peterborough United v Notts County (en.3): Close call: the pick Peterborough United had only 46%; 1-4 was priced at 30%. Ratings moved: Peterborough United attack -0.012, defence -0.032; Notts County attack +0.076, defence +0.024.
- 2026-12-15 Doncaster Rovers v Oxford United (en.3): Close call: the pick Oxford United had only 53%; 1-0 was priced at 23%. Ratings moved: Doncaster Rovers attack +0.003, defence +0.010; Oxford United attack -0.010, defence -0.002.
- 2026-12-15 Barnsley v Milton Keynes (en.3): Drawn 1-1; the model gave the draw 21% and leaned Barnsley (39%). Ratings moved: Barnsley attack -0.010, defence +0.012; Milton Keynes attack -0.023, defence +0.016.
- 2026-12-14 AE Kifisias v OFI Heraklion (gr.1): Drawn 2-2; the model gave the draw 23% and leaned AE Kifisias (40%). Ratings moved: AE Kifisias attack -0.006, defence -0.007; OFI Heraklion attack +0.007, defence +0.004.
- 2026-12-13 PAOK Saloniki v Panathinaikos (gr.1): Close call: the pick PAOK Saloniki had only 44%; 1-2 was priced at 33%. Ratings moved: PAOK Saloniki attack -0.004, defence -0.008; Panathinaikos attack +0.006, defence +0.004.
- 2026-12-13 KAA Gent v Sint-Truidense VV (be.1): Drawn 2-2; the model gave the draw 24% and leaned KAA Gent (43%). Ratings moved: KAA Gent attack -0.003, defence -0.007; Sint-Truidense VV attack +0.007, defence +0.003.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-19 | be.1 | Beveren v Mechelen | 50% / 22% / 28% | Beveren 50% (31%–70%) | Beveren by 1 | 1–1 | – |
| 2026-12-19 | be.1 | Cercle Brugge v Zulte Waregem | 46% / 21% / 33% | Cercle Brugge 46% (28%–64%) | Draw | 1–1 | – |
| 2026-12-19 | be.1 | Lommel v RAAL La | 53% / 23% / 24% | Lommel 53% (34%–72%) | Lommel by 1 | 1–0 | – |
| 2026-12-19 | be.1 | Sporting Charleroi v KRC Genk | 39% / 24% / 38% | Sporting Charleroi 39% (24%–55%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | FSV Mainz v Köln | 49% / 22% / 29% | FSV Mainz 49% (33%–65%) | Draw | 1–1 | – |
| 2026-12-19 | de.1 | Bayer Leverkusen v Eintracht Frankfurt | 69% / 16% / 15% | Bayer Leverkusen 69% (54%–83%) ★ | Bayer Leverkusen by 3+ | 2–1 | Patrik Schick 41% |
| 2026-12-19 | de.1 | Augsburg v Paderborn | 50% / 21% / 29% | Augsburg 50% (30%–70%) | Augsburg by 1 | 1–1 | – |
| 2026-12-19 | de.1 | Leipzig v Dortmund | 40% / 22% / 39% | Leipzig 40% (25%–55%) | Draw | 1–1 | Serhou Guirassy 37% |
| 2026-12-19 | de.1 | Elversberg v Hamburger | 58% / 19% / 23% | Elversberg 58% (38%–78%) | Elversberg by 1 | 2–1 | – |
| 2026-12-19 | en.1 | Bournemouth v Coventry City | 64% / 18% / 19% | Bournemouth 64% (48%–79%) ★ | Bournemouth by 3+ | 2–1 | Álvaro Rodríguez 38% |
| 2026-12-19 | en.1 | Brentford v Newcastle United | 48% / 22% / 29% | Brentford 48% (33%–64%) | Draw | 1–1 | – |
| 2026-12-19 | en.1 | Leeds United v Fulham | 49% / 25% / 26% | Leeds United 49% (35%–64%) | Draw | 1–0 | – |
| 2026-12-19 | en.1 | Liverpool v Tottenham Hotspur | 56% / 21% / 23% | Liverpool 56% (42%–71%) | Liverpool by 1 | 1–0 | Dominik Szoboszlai 25% |
| 2026-12-19 | en.1 | Man City v Hull City | 75% / 14% / 11% | Man City 75% (62%–87%) ★ | Man City by 3+ | 2–0 | Erling Haaland 53% |
| 2026-12-19 | en.2 | Birmingham City v West Ham | 35% / 24% / 42% | West Ham 42% (28%–58%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Bristol City v Cardiff City | 46% / 22% / 33% | Bristol City 46% (29%–62%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Burnley v Stoke City | 48% / 25% / 27% | Burnley 48% (34%–62%) | Draw | 1–0 | – |
| 2026-12-19 | en.2 | Derby County v Lincoln City | 53% / 23% / 25% | Derby County 53% (36%–70%) | Derby County by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Middlesbrough v Portsmouth | 62% / 21% / 17% | Middlesbrough 62% (48%–76%) ★ | Middlesbrough by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Millwall v Charlton Athletic | 57% / 23% / 20% | Millwall 57% (43%–72%) | Millwall by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Norwich City v Wolverhampton Wanderers | 40% / 24% / 36% | Norwich City 40% (26%–54%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Southampton v Blackburn Rovers | 60% / 20% / 19% | Southampton 60% (46%–75%) ★ | Southampton by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Swansea City v Preston North | 58% / 21% / 21% | Swansea City 58% (43%–72%) | Swansea City by 1 | 1–0 | – |
| 2026-12-19 | en.2 | Watford v Bolton Wanderers | 43% / 22% / 35% | Watford 43% (25%–60%) | Draw | 1–1 | – |
| 2026-12-19 | en.2 | Wrexham v Queens Park | 47% / 24% / 29% | Wrexham 47% (32%–61%) | Draw | 1–1 | – |
| 2026-12-19 | en.3 | Wimbledon v Oxford United | 23% / 24% / 53% | Oxford United 53% (38%–70%) | Oxford United by 1 | 0–1 | – |
| 2026-12-19 | en.3 | Barnsley v Huddersfield Town | 31% / 23% / 46% | Huddersfield Town 46% (31%–64%) | Draw | 1–1 | – |
| 2026-12-19 | en.3 | Blackpool v Burton Albion | 48% / 25% / 28% | Blackpool 48% (34%–63%) | Draw | 1–0 | – |
| 2026-12-19 | en.3 | Bromley v Bradford City | 22% / 25% / 53% | Bradford City 53% (36%–71%) | Bradford City by 1 | 0–1 | – |
| 2026-12-19 | en.3 | Leyton Orient v Notts County | 46% / 25% / 29% | Leyton Orient 46% (29%–63%) | Draw | 1–0 | – |
| 2026-12-19 | en.3 | Plymouth Argyle v Mansfield Town | 47% / 23% / 30% | Plymouth Argyle 47% (32%–63%) | Draw | 1–1 | – |
| 2026-12-19 | en.3 | Reading v Leicester City | 40% / 23% / 37% | Reading 40% (25%–55%) | Draw | 1–1 | – |
| 2026-12-19 | en.3 | Sheffield Wednesday v Luton Town | 33% / 23% / 44% | Luton Town 44% (30%–61%) | Draw | 1–1 | – |
| 2026-12-19 | en.3 | Stockport County v Milton Keynes | 60% / 20% / 20% | Stockport County 60% (42%–77%) | Stockport County by 1 | 1–0 | – |
| 2026-12-19 | en.3 | Wigan Athletic v Peterborough United | 49% / 23% / 28% | Wigan Athletic 49% (34%–64%) | Draw | 1–1 | – |
| 2026-12-19 | en.3 | Wycombe Wanderers v Doncaster Rovers | 60% / 21% / 19% | Wycombe Wanderers 60% (45%–75%) ★ | Wycombe Wanderers by 1 | 1–0 | – |
| 2026-12-19 | es.1 | CA Osasuna v Villarreal | 32% / 22% / 46% | Villarreal 46% (31%–63%) | Draw | 1–1 | Georges Mikautadze 22% |
| 2026-12-19 | es.1 | Barça v Real Sociedad | 86% / 8% / 6% | Barça 86% (75%–94%) ★ | Barça by 3+ | 3–1 | Anthony Gordon 60% |
| 2026-12-19 | es.1 | Sevilla v Real Racing | 55% / 19% / 25% | Sevilla 55% (35%–74%) | Sevilla by 1 | 2–1 | – |
| 2026-12-19 | es.1 | Valencia v Espanyol de | 45% / 26% / 29% | Valencia 45% (31%–60%) | Draw | 1–0 | – |
| 2026-12-19 | gr.1 | AE Kifisias v Atromitos | 45% / 22% / 33% | AE Kifisias 45% (28%–63%) | Draw | 1–1 | – |
| 2026-12-19 | gr.1 | Asteras Tripolis v PAOK Saloniki | 17% / 20% / 63% | PAOK Saloniki 63% (47%–80%) ★ | PAOK Saloniki by 1 | 0–1 | – |
| 2026-12-19 | gr.1 | Volos NFC v Levadiakos | 29% / 25% / 47% | Levadiakos 47% (32%–64%) | Draw | 0–1 | – |
| 2026-12-19 | it.1 | Milan v Como | 36% / 24% / 40% | Como 40% (26%–55%) | Draw | 1–1 | Tasos Douvikas 28% |
| 2026-12-19 | it.1 | Roma v Juventus | 46% / 23% / 30% | Roma 46% (32%–61%) | Draw | 1–1 | Donyell Malen 32% |
| 2026-12-19 | it.1 | US Sassuolo v Parma Calcio | 46% / 24% / 30% | US Sassuolo 46% (31%–62%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Utrecht v Heerenveen | 40% / 22% / 38% | Utrecht 40% (25%–56%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | Fortuna Sittard v Sparta Rotterdam | 44% / 23% / 33% | Fortuna Sittard 44% (29%–60%) | Draw | 1–1 | – |
| 2026-12-19 | nl.1 | SBV Excelsior v AZ | 26% / 21% / 54% | AZ 54% (39%–71%) | AZ by 1 | 1–2 | Mexx Meerdink 34% |
| 2026-12-19 | pt.1 | Alverca v Gil Vicente | 38% / 26% / 36% | Alverca 38% (24%–53%) | Draw | 1–1 | – |
| 2026-12-19 | pt.1 | Arouca v Casa Pia | 54% / 23% / 23% | Arouca 54% (39%–70%) | Arouca by 1 | 1–0 | – |
| 2026-12-19 | sco.1 | Dundee United v Kilmarnock | 46% / 22% / 32% | Dundee United 46% (30%–64%) | Draw | 1–1 | – |
| 2026-12-19 | sco.1 | Hibernian v St. Johnstone | 60% / 20% / 20% | Hibernian 60% (42%–76%) | Hibernian by 1 | 1–0 | – |
| 2026-12-19 | sco.1 | Motherwell v Dundee | 58% / 20% / 22% | Motherwell 58% (42%–74%) | Motherwell by 1 | 2–1 | – |
| 2026-12-19 | sco.1 | St. Mirren v Falkirk | 34% / 26% / 40% | Falkirk 40% (26%–58%) | Draw | 1–1 | – |
| 2026-12-19 | tr.1 | Galatasaray v Alanyaspor | 78% / 13% / 9% | Galatasaray 78% (65%–90%) ★ | Galatasaray by 3+ | 2–0 | Victor Osimhen 39% |
| 2026-12-19 | tr.1 | İstanbul Başakşehir v Erzurumspor | 66% / 19% / 16% | İstanbul Başakşehir 66% (48%–82%) ★ | İstanbul Başakşehir by 3+ | 2–0 | – |
| 2026-12-19 | tr.1 | Konyaspor v Eyüpspor | 56% / 24% / 21% | Konyaspor 56% (41%–71%) | Konyaspor by 1 | 1–0 | – |
| 2026-12-20 | be.1 | KVC Westerlo v KAA Gent | 40% / 23% / 37% | KVC Westerlo 40% (25%–55%) | Draw | 1–1 | Ibrahima Cissé 18% |
| 2026-12-20 | be.1 | Royale Union v Brugge | 50% / 22% / 28% | Royale Union 50% (35%–65%) | Royale Union by 1 | 1–1 | Nicolò Tresoldi 32% |
| 2026-12-20 | be.1 | Sint-Truidense VV v Kortrijk | 71% / 16% / 13% | Sint-Truidense VV 71% (55%–86%) ★ | Sint-Truidense VV by 3+ | 2–0 | Samed Baždar 33% |
| 2026-12-20 | be.1 | Standard Liège v RSC Anderlecht | 31% / 24% / 44% | RSC Anderlecht 44% (30%–62%) | Draw | 1–1 | Mihajlo Cvetković 24% |
| 2026-12-20 | de.1 | Union Berlin v Hoffenheim | 28% / 21% / 52% | Hoffenheim 52% (36%–69%) | Hoffenheim by 1 | 1–2 | Fisnik Asllani 33% |
| 2026-12-20 | de.1 | Schalke v Borussia Mönchengladbach | 42% / 23% / 35% | Schalke 42% (24%–63%) | Draw | 1–1 | – |
| 2026-12-20 | de.1 | Freiburg v Stuttgart | 47% / 21% / 32% | Freiburg 47% (32%–62%) | Draw | 1–1 | Vincenzo Grifo 33% |
| 2026-12-20 | en.1 | Arsenal v Man Utd | 68% / 19% / 14% | Arsenal 68% (54%–80%) ★ | Arsenal by 1 | 2–0 | Viktor Gyökeres 44% |
| 2026-12-20 | en.1 | Brighton & v Ipswich Town | 66% / 18% / 16% | Brighton & 66% (51%–80%) ★ | Brighton & by 3+ | 2–0 | Ibrahim Osman 34% |
| 2026-12-20 | en.1 | Nottingham Forest v Everton | 46% / 26% / 28% | Nottingham Forest 46% (32%–60%) | Draw | 1–0 | – |
| 2026-12-20 | en.1 | Sunderland v Crystal Palace | 39% / 26% / 35% | Sunderland 39% (27%–53%) | Draw | 1–1 | Jean-Philippe Mateta 18% |
| 2026-12-20 | es.1 | Deportivo Alavés v Elche | 50% / 23% / 27% | Deportivo Alavés 50% (35%–66%) | Deportivo Alavés by 1 | 1–1 | – |
| 2026-12-20 | es.1 | Getafe v Levante | 39% / 26% / 35% | Getafe 39% (26%–53%) | Draw | 1–1 | Iván Azón 13% |
| 2026-12-20 | es.1 | Rayo Vallecano v Málaga | 62% / 21% / 18% | Rayo Vallecano 62% (44%–79%) | Rayo Vallecano by 1 | 1–0 | – |
| 2026-12-20 | es.1 | Celta de v Atlético | 28% / 24% / 48% | Atlético 48% (35%–63%) | Draw | 1–1 | Julián Alvarez 37% |
| 2026-12-20 | es.1 | Deportivo La v Real Madrid | 15% / 18% / 67% | Real Madrid 67% (49%–85%) ★ | Real Madrid by 3+ | 0–2 | Kylian Mbappé 60% |
| 2026-12-20 | gr.1 | Aris Saloniki v AEK Athen | 24% / 24% / 52% | AEK Athen 52% (36%–69%) | AEK Athen by 1 | 0–1 | Luka Jović 23% |
| 2026-12-20 | gr.1 | OFI Heraklion v Kalamata | 50% / 21% / 29% | OFI Heraklion 50% (31%–70%) | OFI Heraklion by 1 | 1–1 | Taxiarchis Fountas 49% |
| 2026-12-20 | gr.1 | Olympiakos SFP v Panetolikos | 81% / 14% / 5% | Olympiakos SFP 81% (69%–91%) ★ | Olympiakos SFP by 3+ | 2–0 | João Silva 32% |
| 2026-12-20 | gr.1 | Panathinaikos v Iraklis | 76% / 15% / 10% | Panathinaikos 76% (60%–89%) ★ | Panathinaikos by 3+ | 2–0 | Elmin Rastoder 35% |
| 2026-12-20 | it.1 | ACF Fiorentina v Bologna | 38% / 24% / 39% | Bologna 39% (25%–55%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Atalanta BC v Napoli | 40% / 24% / 37% | Atalanta BC 40% (26%–55%) | Draw | 1–1 | Rasmus Højlund 24% |
| 2026-12-20 | it.1 | Genoa CFC v Udinese Calcio | 44% / 25% / 31% | Genoa CFC 44% (29%–59%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Torino v Cagliari Calcio | 45% / 25% / 30% | Torino 45% (31%–61%) | Draw | 1–1 | – |
| 2026-12-20 | it.1 | Venezia v Monza | 41% / 24% / 35% | Venezia 41% (23%–59%) | Draw | 1–1 | – |
| 2026-12-20 | nl.1 | Feyenoord v Twente '65 | 45% / 22% / 33% | Feyenoord 45% (31%–60%) | Draw | 1–1 | Wout Weghorst 24% |
| 2026-12-20 | nl.1 | Go Ahead v Ajax | 25% / 19% / 56% | Ajax 56% (40%–72%) | Ajax by 1 | 1–2 | Tolu Arokodare 26% |
| 2026-12-20 | nl.1 | NEC v ADO Den | 65% / 17% / 18% | NEC 65% (46%–82%) ★ | NEC by 3+ | 2–1 | Bryan Linssen 48% |
| 2026-12-20 | nl.1 | PSV v PEC Zwolle | 86% / 9% / 6% | PSV 86% (75%–94%) ★ | PSV by 3+ | 3–0 | Ivan Perišić 32% |
| 2026-12-20 | nl.1 | Cambuur-Leeuwarden v Groningen | 43% / 20% / 37% | Cambuur-Leeuwarden 43% (25%–64%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Nacional v Moreirense | 41% / 27% / 32% | Nacional 41% (27%–56%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Santa Clara v Vitória Guimarães | 41% / 29% / 30% | Santa Clara 41% (27%–55%) | Draw | 1–0 | – |
| 2026-12-20 | pt.1 | Estrela da v CS Marítimo | 45% / 24% / 32% | Estrela da 45% (26%–64%) | Draw | 1–1 | – |
| 2026-12-20 | pt.1 | Sporting Clube v Académico de | 60% / 21% / 19% | Sporting Clube 60% (42%–77%) | Sporting Clube by 1 | 1–0 | Ricardo Horta 29% |
| 2026-12-20 | pt.1 | Sporting v GD Estoril | 81% / 12% / 7% | Sporting 81% (69%–92%) ★ | Sporting by 3+ | 2–0 | Luis Suárez 54% |
| 2026-12-20 | sco.1 | Aberdeen v Celtic | 13% / 15% / 72% | Celtic 72% (57%–86%) ★ | Celtic by 3+ | 0–2 | Camilo Durán 42% |
| 2026-12-20 | sco.1 | Rangers v Heart of | 50% / 21% / 29% | Rangers 50% (35%–66%) | Rangers by 1 | 1–1 | Cláudio Braga 21% |
| 2026-12-20 | tr.1 | Beşiktaş v Çaykur Rizespor | 63% / 18% / 19% | Beşiktaş 63% (47%–78%) ★ | Beşiktaş by 3+ | 2–1 | Hyeongyu Oh 27% |
| 2026-12-20 | tr.1 | Gençlerbirliği v Corum | 40% / 23% / 37% | Gençlerbirliği 40% (22%–59%) | Draw | 1–1 | – |
| 2026-12-20 | tr.1 | Samsunspor v Gaziantep | 54% / 22% / 24% | Samsunspor 54% (38%–70%) | Samsunspor by 1 | 1–1 | – |
| 2026-12-21 | en.1 | Chelsea v Villa | 39% / 22% / 39% | Villa 39% (25%–56%) | Draw | 1–1 | Nicolas Jackson 31% |
| 2026-12-21 | es.1 | Athletic Club v Betis | 45% / 24% / 31% | Athletic Club 45% (31%–60%) | Draw | 1–1 | Abde Ezzalzouli 18% |
| 2026-12-21 | pt.1 | Famalicão v Porto | 20% / 25% / 55% | Porto 55% (40%–71%) | Porto by 1 | 0–1 | Samu 24% |
| 2026-12-21 | pt.1 | Rio Ave v Sport Lisboa | 8% / 12% / 80% | Sport Lisboa 80% (67%–92%) ★ | Sport Lisboa by 3+ | 0–2 | Jhon Durán 36% |
| 2026-12-21 | tr.1 | Trabzonspor v Kocaelispor | 57% / 24% / 20% | Trabzonspor 57% (42%–72%) | Trabzonspor by 1 | 1–0 | Mohamed Salah 31% |
| 2026-12-26 | en.1 | Villa v Leeds United | 46% / 24% / 30% | Villa 46% (32%–60%) | Draw | 1–1 | Nicolas Jackson 30% |
| 2026-12-26 | en.1 | Everton v Sunderland | 49% / 27% / 24% | Everton 49% (35%–64%) | Draw | 1–0 | Timur Tutierov 12% |
| 2026-12-26 | en.1 | Fulham v Brighton & | 32% / 26% / 42% | Brighton & 42% (29%–57%) | Draw | 0–1 | Ibrahim Osman 22% |
| 2026-12-26 | en.1 | Hull City v Liverpool | 21% / 20% / 59% | Liverpool 59% (44%–75%) | Liverpool by 1 | 1–2 | Dominik Szoboszlai 27% |
| 2026-12-26 | en.1 | Ipswich Town v Brentford | 26% / 21% / 54% | Brentford 54% (38%–72%) | Brentford by 1 | 1–2 | – |
| 2026-12-26 | en.1 | Newcastle United v Man City | 30% / 22% / 48% | Man City 48% (33%–65%) | Draw | 1–1 | Erling Haaland 40% |
| 2026-12-26 | en.1 | Tottenham Hotspur v Bournemouth | 37% / 24% / 39% | Bournemouth 39% (25%–55%) | Draw | 1–1 | Álvaro Rodríguez 25% |
| 2026-12-26 | en.2 | Blackburn Rovers v Birmingham City | 36% / 25% / 39% | Birmingham City 39% (26%–55%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Bolton Wanderers v Burnley | 39% / 22% / 39% | Bolton Wanderers 39% (23%–58%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Cardiff City v Millwall | 39% / 22% / 39% | Millwall 39% (24%–58%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Charlton Athletic v Southampton | 27% / 24% / 50% | Southampton 50% (35%–66%) | Draw | 0–1 | – |
| 2026-12-26 | en.2 | Lincoln City v West Bromwich | 27% / 24% / 49% | West Bromwich 49% (33%–68%) | Draw | 0–1 | – |
| 2026-12-26 | en.2 | Portsmouth v Watford | 52% / 24% / 25% | Portsmouth 52% (37%–66%) | Portsmouth by 1 | 1–0 | – |
| 2026-12-26 | en.2 | Preston North v Derby County | 43% / 24% / 34% | Preston North 43% (28%–57%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Queens Park v Bristol City | 51% / 23% / 26% | Queens Park 51% (37%–66%) | Queens Park by 1 | 1–0 | – |
| 2026-12-26 | en.2 | Sheffield United v Middlesbrough | 36% / 24% / 41% | Middlesbrough 41% (27%–57%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Stoke City v Wrexham | 39% / 27% / 35% | Stoke City 39% (26%–53%) | Draw | 1–0 | – |
| 2026-12-26 | en.2 | West Ham v Norwich City | 57% / 20% / 23% | West Ham 57% (42%–72%) | West Ham by 1 | 2–1 | – |
| 2026-12-26 | en.2 | Wolverhampton Wanderers v Swansea City | 53% / 23% / 24% | Wolverhampton Wanderers 53% (39%–68%) | Wolverhampton Wanderers by 1 | 1–0 | – |
| 2026-12-27 | en.1 | Coventry City v Chelsea | 32% / 21% / 47% | Chelsea 47% (31%–66%) | Draw | 1–1 | – |
| 2026-12-27 | en.1 | Crystal Palace v Arsenal | 15% / 21% / 64% | Arsenal 64% (51%–79%) ★ | Arsenal by 1 | 0–1 | Viktor Gyökeres 41% |
| 2026-12-27 | en.1 | Man Utd v Nottingham Forest | 43% / 23% / 34% | Man Utd 43% (28%–58%) | Draw | 1–1 | Bruno Fernandes 31% |
| 2026-12-27 | pt.1 | Casa Pia v Famalicão | 27% / 27% / 47% | Famalicão 47% (32%–63%) | Draw | 0–1 | – |
| 2026-12-27 | pt.1 | Santa Clara v Estrela da | 51% / 26% / 23% | Santa Clara 51% (36%–66%) | Draw | 1–0 | – |
| 2026-12-27 | pt.1 | CS Marítimo v Sporting Clube | 22% / 22% / 56% | Sporting Clube 56% (37%–77%) | Sporting Clube by 1 | 0–1 | Ricardo Horta 27% |
| 2026-12-27 | pt.1 | Porto v Nacional | 77% / 16% / 8% | Porto 77% (64%–88%) ★ | Porto by 3+ | 2–0 | Samu 33% |
| 2026-12-27 | pt.1 | GD Estoril v Alverca | 43% / 23% / 34% | GD Estoril 43% (26%–60%) | Draw | 1–1 | – |
| 2026-12-27 | pt.1 | Gil Vicente v Arouca | 46% / 25% / 30% | Gil Vicente 46% (31%–61%) | Draw | 1–0 | – |
| 2026-12-27 | pt.1 | Moreirense v Académico de | 37% / 25% / 39% | Académico de 39% (23%–59%) | Draw | 1–1 | – |
| 2026-12-27 | pt.1 | Sport Lisboa v Sporting | 46% / 23% / 31% | Sport Lisboa 46% (31%–61%) | Draw | 1–1 | Luis Suárez 29% |
| 2026-12-27 | pt.1 | Vitória Guimarães v Rio Ave | 57% / 23% / 20% | Vitória Guimarães 57% (42%–73%) | Vitória Guimarães by 1 | 1–0 | – |
| 2026-12-29 | en.1 | Everton v Man City | 25% / 23% / 52% | Man City 52% (37%–69%) | Man City by 1 | 0–1 | Erling Haaland 39% |
| 2026-12-29 | en.1 | Hull City v Leeds United | 26% / 24% / 51% | Leeds United 51% (36%–67%) | Leeds United by 1 | 0–1 | – |
| 2026-12-29 | en.1 | Tottenham Hotspur v Brighton & | 34% / 25% / 41% | Brighton & 41% (27%–56%) | Draw | 1–1 | Ibrahim Osman 22% |
| 2026-12-29 | en.2 | Birmingham City v Cardiff City | 56% / 20% / 24% | Birmingham City 56% (39%–73%) | Birmingham City by 1 | 2–1 | – |
| 2026-12-29 | en.2 | Bristol City v Stoke City | 42% / 26% / 32% | Bristol City 42% (29%–56%) | Draw | 1–0 | – |
| 2026-12-29 | en.2 | Burnley v Lincoln City | 59% / 21% / 20% | Burnley 59% (42%–76%) | Burnley by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Derby County v Sheffield United | 36% / 24% / 41% | Sheffield United 41% (27%–57%) | Draw | 1–1 | – |
| 2026-12-29 | en.2 | Middlesbrough v Bolton Wanderers | 70% / 16% / 14% | Middlesbrough 70% (53%–85%) ★ | Middlesbrough by 3+ | 2–0 | – |
| 2026-12-29 | en.2 | Millwall v Portsmouth | 52% / 24% / 24% | Millwall 52% (38%–66%) | Millwall by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Norwich City v Charlton Athletic | 61% / 21% / 18% | Norwich City 61% (46%–76%) ★ | Norwich City by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Southampton v West Ham | 40% / 22% / 37% | Southampton 40% (26%–56%) | Draw | 1–1 | – |
| 2026-12-29 | en.2 | Swansea City v Queens Park | 49% / 23% / 29% | Swansea City 49% (34%–64%) | Draw | 1–1 | – |
| 2026-12-29 | en.2 | Watford v Wolverhampton Wanderers | 25% / 24% / 51% | Wolverhampton Wanderers 51% (37%–67%) | Wolverhampton Wanderers by 1 | 0–1 | – |
| 2026-12-29 | en.2 | West Bromwich v Preston North | 60% / 21% / 19% | West Bromwich 60% (45%–74%) | West Bromwich by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Wrexham v Blackburn Rovers | 50% / 25% / 25% | Wrexham 50% (36%–65%) | Draw | 1–0 | – |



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
| FC Barcelona | +3.88 | 0.12 |
| Real Madrid CF | +3.17 | 0.13 |
| FC Bayern München | +3.09 | 0.13 |
| Paris Saint-Germain FC | +3.05 | 0.13 |
| Manchester City FC | +2.83 | 0.13 |
| FC Internazionale Milano | +2.69 | 0.13 |
| Arsenal FC | +2.63 | 0.14 |
| Liverpool FC | +2.47 | 0.13 |
| AS Roma | +2.26 | 0.13 |
| Sport Lisboa e Benfica | +2.21 | 0.14 |
| Aston Villa FC | +2.18 | 0.13 |
| AFC Bournemouth | +2.12 | 0.13 |
| Brentford FC | +2.12 | 0.14 |
| Club Atlético de Madrid | +2.05 | 0.13 |
| Brighton & Hove Albion FC | +2.04 | 0.13 |
| Chelsea FC | +2.01 | 0.14 |
| Bayer 04 Leverkusen | +1.98 | 0.13 |
| Como 1907 | +1.95 | 0.13 |
| Sporting Clube de Portugal | +1.91 | 0.14 |
| Juventus FC | +1.88 | 0.14 |
