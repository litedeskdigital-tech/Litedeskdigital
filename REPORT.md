# Model report

Generated 2026-12-26. Ratings include results up to 2026-12-23. Parameter set v4 (tuned 2026-12-10).

Sources: openfootball cl 2023-24, openfootball cl 2024-25, openfootball cl 2025-26, openfootball en.1 2023-24, openfootball en.2 2023-24, openfootball es.1 2023-24, openfootball de.1 2023-24, openfootball it.1 2023-24, openfootball fr.1 2023-24, openfootball pt.1 2023-24, openfootball nl.1 2023-24, openfootball at.1 2023-24, openfootball en.1 2024-25, openfootball en.2 2024-25, openfootball en.3 2024-25, openfootball es.1 2024-25, openfootball de.1 2024-25, openfootball it.1 2024-25, openfootball fr.1 2024-25, openfootball pt.1 2024-25, openfootball nl.1 2024-25, openfootball at.1 2024-25, openfootball be.1 2024-25, openfootball tr.1 2024-25, openfootball sco.1 2024-25, openfootball gr.1 2024-25, openfootball en.1 2025-26, openfootball en.2 2025-26, openfootball en.3 2025-26, openfootball es.1 2025-26, openfootball de.1 2025-26, openfootball it.1 2025-26, openfootball fr.1 2025-26, openfootball pt.1 2025-26, openfootball nl.1 2025-26, openfootball at.1 2025-26, openfootball be.1 2025-26, openfootball tr.1 2025-26, openfootball sco.1 2025-26, openfootball gr.1 2025-26, openfootball en.1 2026-27, openfootball en.2 2026-27, openfootball es.1 2026-27, openfootball de.1 2026-27, openfootball it.1 2026-27, openfootball fr.1 2026-27, openfootball pt.1 2026-27, openfootball nl.1 2026-27, 30 provisional hand-entered CL rows, UEFA matches: 816 rows, 1 clubs skipped (see data/uefa-import.json), football-data.co.uk: 39 files, 2116 league results this season, UEFA player stats 2026-27: 2086 players from 107 clubs, 1 clubs unmapped (see data/uefa-teams.json).

- Model vs bookmaker closing odds (football-data.co.uk), 703 matches: model log loss 0.985, market 0.965 (lower is better).

## Live record (predictions frozen before kick-off)

- Scored predictions: 924; log loss 0.981 (1.099 = guessing); most-likely outcome right 53%
- High-probability picks: 234, won 74% (they average 72% predicted)
- Latest refreshed call (last update before kick-off): log loss 0.981 over 923 games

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
| 0–20% | 15% | 15% | 542 |
| 20–40% | 27% | 28% | 1399 |
| 40–60% | 49% | 47% | 569 |
| 60–80% | 68% | 69% | 219 |
| 80–100% | 85% | 84% | 43 |

## Walk-forward backtest (all history)

all 15400 matches log loss 0.990, accuracy 52%; Champions League 507 matches log loss 0.893, accuracy 60%

## Learning

- Last tuning check 2026-12-10: tuned — calibration slip: last 200 predictions log loss 1.060 vs expected 0.983 (z=2.16)
- Settings: drift 0.00005/day, prior variance 0.1, Dixon–Coles ρ 0.04, newcomer offset 0, foreign prior -0.5, goal cap 6, competition half-life 1460 days

## Recent misses

- 2026-12-23 Olympiakos SFP v AEK Athen (gr.1): Drawn 1-1; the model gave the draw 28% and leaned Olympiakos SFP (47%). Ratings moved: Olympiakos SFP attack -0.005, defence -0.003; AEK Athen attack +0.002, defence +0.006.
- 2026-12-22 Mansfield Town v Leyton Orient (en.3): Drawn 1-1; the model gave the draw 24% and leaned Mansfield Town (44%). Ratings moved: Mansfield Town attack -0.010, defence +0.003; Leyton Orient attack -0.003, defence +0.010.
- 2026-12-21 Trabzonspor v Kocaelispor (tr.1): Close call: the pick Trabzonspor had only 57%; 0-1 was priced at 20%. Ratings moved: Trabzonspor attack -0.017, defence -0.005; Kocaelispor attack +0.007, defence +0.025.
- 2026-12-20 Samsunspor v Gaziantep (tr.1): Drawn 1-1; the model gave the draw 22% and leaned Samsunspor (54%). Ratings moved: Samsunspor attack -0.007, defence +0.003; Gaziantep attack -0.003, defence +0.006.
- 2026-12-20 Aris Saloniki v AEK Athen (gr.1): Drawn 0-0; the model gave the draw 24% and leaned AEK Athen (52%). Ratings moved: Aris Saloniki attack -0.007, defence +0.024; AEK Athen attack -0.015, defence +0.006.
- 2026-12-20 Royale Union v Brugge (be.1): Drawn 2-2; the model gave the draw 22% and leaned Royale Union (50%). Ratings moved: Royale Union attack -0.002, defence -0.006; Brugge attack +0.004, defence +0.002.
- 2026-12-20 Arouca v Casa Pia (pt.1): Drawn 1-1; the model gave the draw 23% and leaned Arouca (55%). Ratings moved: Arouca attack -0.004, defence -0.009; Casa Pia attack +0.011, defence +0.004.
- 2026-12-20 Estrela da v CS Marítimo (pt.1): Drawn 1-1; the model gave the draw 24% and leaned Estrela da (43%). Ratings moved: Estrela da attack -0.015, defence -0.003; CS Marítimo attack +0.007, defence +0.023.
- 2026-12-20 Santa Clara v Vitória Guimarães (pt.1): Drawn 1-1; the model gave the draw 29% and leaned Santa Clara (41%). Ratings moved: Santa Clara attack +0.009, defence -0.020; Vitória Guimarães attack +0.018, defence -0.008.
- 2026-12-20 Nacional v Moreirense (pt.1): Drawn 1-1; the model gave the draw 27% and leaned Nacional (41%). Ratings moved: Nacional attack +0.002, defence +0.001; Moreirense attack -0.001, defence -0.002.
- 2026-12-20 Cambuur-Leeuwarden v Groningen (nl.1): Close call: the pick Cambuur-Leeuwarden had only 43%; 1-2 was priced at 37%. Ratings moved: Cambuur-Leeuwarden attack -0.020, defence +0.003; Groningen attack -0.002, defence +0.011.
- 2026-12-20 Go Ahead v Ajax (nl.1): Drawn 0-0; the model gave the draw 19% and leaned Ajax (57%). Ratings moved: Go Ahead attack -0.003, defence +0.022; Ajax attack -0.016, defence +0.003.

## Upcoming (next days)

| Date | Comp | Match | H / D / A | Pick | Margin | Score | Bonus scorer |
|---|---|---|---|---|---|---|---|
| 2026-12-26 | be.1 | Brugge v Sporting Charleroi | 75% / 14% / 11% | Brugge 75% (60%–88%) ★ | Brugge by 3+ | 2–0 | Nicolò Tresoldi 57% |
| 2026-12-26 | be.1 | Kortrijk v Cercle Brugge | 30% / 22% / 47% | Cercle Brugge 47% (30%–67%) | Draw | 1–1 | – |
| 2026-12-26 | be.1 | Oud-Heverlee Leuven v KVC Westerlo | 44% / 22% / 34% | Oud-Heverlee Leuven 44% (28%–61%) | Draw | 1–1 | – |
| 2026-12-26 | be.1 | RAAL La v Beveren | 40% / 24% / 36% | RAAL La 40% (22%–59%) | Draw | 1–1 | – |
| 2026-12-26 | be.1 | Standard Liège v Royale Union | 18% / 22% / 60% | Royale Union 60% (45%–76%) | Royale Union by 1 | 0–1 | Guilherme Smith 28% |
| 2026-12-26 | en.1 | Villa v Leeds United | 45% / 24% / 31% | Villa 45% (31%–59%) | Draw | 1–1 | Nicolas Jackson 30% |
| 2026-12-26 | en.1 | Everton v Sunderland | 49% / 27% / 25% | Everton 49% (35%–63%) | Draw | 1–0 | Timur Tutierov 12% |
| 2026-12-26 | en.1 | Fulham v Brighton & | 30% / 25% / 45% | Brighton & 45% (31%–60%) | Draw | 0–1 | Ibrahim Osman 23% |
| 2026-12-26 | en.1 | Hull City v Liverpool | 21% / 20% / 59% | Liverpool 59% (44%–75%) | Liverpool by 1 | 1–2 | Dominik Szoboszlai 26% |
| 2026-12-26 | en.1 | Ipswich Town v Brentford | 26% / 21% / 54% | Brentford 54% (38%–71%) | Brentford by 1 | 1–2 | – |
| 2026-12-26 | en.1 | Newcastle United v Man City | 31% / 22% / 47% | Man City 47% (32%–63%) | Draw | 1–1 | Erling Haaland 40% |
| 2026-12-26 | en.1 | Tottenham Hotspur v Bournemouth | 38% / 24% / 38% | Bournemouth 38% (25%–54%) | Draw | 1–1 | Álvaro Rodríguez 25% |
| 2026-12-26 | en.2 | Blackburn Rovers v Birmingham City | 36% / 25% / 39% | Birmingham City 39% (26%–55%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Bolton Wanderers v Burnley | 39% / 22% / 39% | Burnley 39% (23%–59%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Cardiff City v Millwall | 40% / 22% / 38% | Cardiff City 40% (25%–57%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Charlton Athletic v Southampton | 27% / 23% / 50% | Southampton 50% (36%–67%) | Southampton by 1 | 1–1 | – |
| 2026-12-26 | en.2 | Lincoln City v West Bromwich | 26% / 24% / 49% | West Bromwich 49% (34%–68%) | Draw | 0–1 | – |
| 2026-12-26 | en.2 | Portsmouth v Watford | 51% / 24% / 25% | Portsmouth 51% (37%–65%) | Portsmouth by 1 | 1–0 | – |
| 2026-12-26 | en.2 | Preston North v Derby County | 43% / 24% / 33% | Preston North 43% (29%–58%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Queens Park v Bristol City | 52% / 23% / 25% | Queens Park 52% (38%–67%) | Queens Park by 1 | 1–0 | – |
| 2026-12-26 | en.2 | Sheffield United v Middlesbrough | 35% / 24% / 41% | Middlesbrough 41% (28%–57%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | Stoke City v Wrexham | 39% / 26% / 34% | Stoke City 39% (27%–53%) | Draw | 1–1 | – |
| 2026-12-26 | en.2 | West Ham v Norwich City | 58% / 20% / 22% | West Ham 58% (43%–73%) | West Ham by 1 | 2–1 | – |
| 2026-12-26 | en.2 | Wolverhampton Wanderers v Swansea City | 54% / 23% / 23% | Wolverhampton Wanderers 54% (39%–68%) | Wolverhampton Wanderers by 1 | 1–0 | – |
| 2026-12-26 | en.3 | Bradford City v Stockport County | 30% / 27% / 43% | Stockport County 43% (30%–59%) | Draw | 0–1 | – |
| 2026-12-26 | en.3 | Burton Albion v Sheffield Wednesday | 35% / 26% / 39% | Sheffield Wednesday 39% (26%–55%) | Draw | 1–1 | – |
| 2026-12-26 | en.3 | Doncaster Rovers v Wigan Athletic | 33% / 28% / 39% | Wigan Athletic 39% (27%–55%) | Draw | 0–1 | – |
| 2026-12-26 | en.3 | Huddersfield Town v Blackpool | 61% / 20% / 19% | Huddersfield Town 61% (46%–76%) ★ | Huddersfield Town by 1 | 1–0 | – |
| 2026-12-26 | en.3 | Leicester City v Wimbledon | 68% / 19% / 14% | Leicester City 68% (53%–82%) ★ | Leicester City by 1 | 1–0 | – |
| 2026-12-26 | en.3 | Luton Town v Bromley | 77% / 14% / 9% | Luton Town 77% (62%–90%) ★ | Luton Town by 3+ | 2–0 | – |
| 2026-12-26 | en.3 | Mansfield Town v Barnsley | 49% / 22% / 29% | Mansfield Town 49% (34%–64%) | Draw | 1–1 | – |
| 2026-12-26 | en.3 | Milton Keynes v Leyton Orient | 47% / 22% / 31% | Milton Keynes 47% (30%–65%) | Draw | 1–1 | – |
| 2026-12-26 | en.3 | Notts County v Cambridge United | 46% / 26% / 27% | Notts County 46% (30%–64%) | Draw | 1–0 | – |
| 2026-12-26 | en.3 | Oxford United v Plymouth Argyle | 54% / 22% / 24% | Oxford United 54% (39%–70%) | Oxford United by 1 | 1–0 | – |
| 2026-12-26 | en.3 | Peterborough United v Wycombe Wanderers | 38% / 22% / 41% | Wycombe Wanderers 41% (26%–58%) | Draw | 1–1 | – |
| 2026-12-26 | en.3 | Stevenage v Reading | 37% / 27% / 36% | Stevenage 37% (24%–50%) | Draw | 1–1 | – |
| 2026-12-26 | sco.1 | Celtic v Motherwell | 72% / 15% / 13% | Celtic 72% (57%–85%) ★ | Celtic by 3+ | 2–0 | Camilo Durán 43% |
| 2026-12-26 | sco.1 | Dundee v St. Mirren | 42% / 23% / 35% | Dundee 42% (26%–58%) | Draw | 1–1 | – |
| 2026-12-26 | sco.1 | Falkirk v Dundee United | 45% / 24% / 31% | Falkirk 45% (30%–62%) | Draw | 1–1 | – |
| 2026-12-26 | sco.1 | Kilmarnock v Rangers | 20% / 19% / 62% | Rangers 62% (46%–79%) ★ | Rangers by 1 | 1–2 | – |
| 2026-12-26 | sco.1 | St. Johnstone v Aberdeen | 44% / 24% / 33% | St. Johnstone 44% (28%–61%) | Draw | 1–1 | – |
| 2026-12-27 | be.1 | KAA Gent v Royal Antwerp | 53% / 23% / 24% | KAA Gent 53% (38%–69%) | KAA Gent by 1 | 1–0 | Ibrahima Cissé 21% |
| 2026-12-27 | be.1 | KRC Genk v Lommel | 64% / 18% / 17% | KRC Genk 64% (45%–82%) ★ | KRC Genk by 3+ | 2–0 | – |
| 2026-12-27 | be.1 | Mechelen v Zulte Waregem | 38% / 22% / 40% | Zulte Waregem 40% (24%–59%) | Draw | 1–1 | – |
| 2026-12-27 | be.1 | RSC Anderlecht v Sint-Truidense VV | 55% / 21% / 24% | RSC Anderlecht 55% (40%–71%) | RSC Anderlecht by 1 | 2–1 | Mihajlo Cvetković 31% |
| 2026-12-27 | en.1 | Coventry City v Chelsea | 33% / 21% / 46% | Chelsea 46% (30%–64%) | Draw | 1–1 | – |
| 2026-12-27 | en.1 | Crystal Palace v Arsenal | 16% / 21% / 64% | Arsenal 64% (50%–78%) ★ | Arsenal by 1 | 0–1 | Viktor Gyökeres 41% |
| 2026-12-27 | en.1 | Man Utd v Nottingham Forest | 43% / 23% / 34% | Man Utd 43% (29%–58%) | Draw | 1–1 | Bruno Fernandes 32% |
| 2026-12-27 | pt.1 | Casa Pia v Famalicão | 27% / 26% / 46% | Famalicão 46% (32%–63%) | Draw | 0–1 | – |
| 2026-12-27 | pt.1 | Santa Clara v Estrela da | 51% / 26% / 23% | Santa Clara 51% (36%–66%) | Draw | 1–0 | – |
| 2026-12-27 | pt.1 | GD Estoril v Alverca | 44% / 23% / 34% | GD Estoril 44% (27%–60%) | Draw | 1–1 | – |
| 2026-12-27 | pt.1 | Moreirense v Académico de | 37% / 24% / 39% | Académico de 39% (23%–59%) | Draw | 1–1 | – |
| 2026-12-27 | pt.1 | Sport Lisboa v Sporting | 47% / 23% / 31% | Sport Lisboa 47% (32%–62%) | Draw | 1–1 | Luis Suárez 29% |
| 2026-12-27 | pt.1 | Vitória Guimarães v Rio Ave | 59% / 22% / 19% | Vitória Guimarães 59% (43%–74%) | Vitória Guimarães by 1 | 1–0 | – |
| 2026-12-27 | sco.1 | Heart of v Hibernian | 56% / 20% / 23% | Heart of 56% (41%–72%) | Heart of by 1 | 2–1 | Cláudio Braga 29% |
| 2026-12-28 | pt.1 | CS Marítimo v Sporting Clube | 22% / 22% / 56% | Sporting Clube 56% (37%–76%) | Sporting Clube by 1 | 0–1 | Ricardo Horta 27% |
| 2026-12-28 | pt.1 | Porto v Nacional | 78% / 15% / 8% | Porto 78% (65%–89%) ★ | Porto by 3+ | 2–0 | Samu 34% |
| 2026-12-28 | pt.1 | Gil Vicente v Arouca | 46% / 25% / 29% | Gil Vicente 46% (31%–61%) | Draw | 1–0 | – |
| 2026-12-29 | en.1 | Everton v Man City | 25% / 23% / 53% | Man City 53% (38%–69%) | Man City by 1 | 0–1 | Erling Haaland 39% |
| 2026-12-29 | en.1 | Hull City v Leeds United | 25% / 23% / 52% | Leeds United 52% (38%–69%) | Leeds United by 1 | 0–1 | – |
| 2026-12-29 | en.1 | Tottenham Hotspur v Brighton & | 33% / 25% / 42% | Brighton & 42% (28%–57%) | Draw | 1–1 | Ibrahim Osman 23% |
| 2026-12-29 | en.2 | Birmingham City v Cardiff City | 54% / 20% / 26% | Birmingham City 54% (37%–71%) | Birmingham City by 1 | 2–1 | – |
| 2026-12-29 | en.2 | Bristol City v Stoke City | 41% / 26% / 34% | Bristol City 41% (27%–55%) | Draw | 1–1 | – |
| 2026-12-29 | en.2 | Burnley v Lincoln City | 58% / 21% / 21% | Burnley 58% (41%–75%) | Burnley by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Derby County v Sheffield United | 36% / 24% / 40% | Sheffield United 40% (27%–56%) | Draw | 1–1 | – |
| 2026-12-29 | en.2 | Middlesbrough v Bolton Wanderers | 71% / 16% / 14% | Middlesbrough 71% (54%–85%) ★ | Middlesbrough by 3+ | 2–0 | – |
| 2026-12-29 | en.2 | Millwall v Portsmouth | 52% / 24% / 24% | Millwall 52% (38%–66%) | Millwall by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Norwich City v Charlton Athletic | 61% / 21% / 18% | Norwich City 61% (47%–76%) ★ | Norwich City by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Southampton v West Ham | 40% / 22% / 38% | Southampton 40% (25%–55%) | Draw | 1–1 | – |
| 2026-12-29 | en.2 | Swansea City v Queens Park | 48% / 23% / 29% | Swansea City 48% (34%–64%) | Draw | 1–1 | – |
| 2026-12-29 | en.2 | Watford v Wolverhampton Wanderers | 25% / 24% / 51% | Wolverhampton Wanderers 51% (37%–67%) | Wolverhampton Wanderers by 1 | 0–1 | – |
| 2026-12-29 | en.2 | West Bromwich v Preston North | 60% / 21% / 18% | West Bromwich 60% (46%–74%) ★ | West Bromwich by 1 | 1–0 | – |
| 2026-12-29 | en.2 | Wrexham v Blackburn Rovers | 51% / 25% / 25% | Wrexham 51% (37%–66%) | Wrexham by 1 | 1–0 | – |
| 2026-12-30 | en.1 | Villa v Liverpool | 42% / 23% / 36% | Villa 42% (28%–56%) | Draw | 1–1 | Nicolas Jackson 31% |
| 2026-12-30 | en.1 | Coventry City v Brentford | 30% / 21% / 50% | Brentford 50% (34%–68%) | Brentford by 1 | 1–1 | – |
| 2026-12-30 | en.1 | Crystal Palace v Bournemouth | 29% / 22% / 49% | Bournemouth 49% (34%–66%) | Draw | 1–1 | Álvaro Rodríguez 30% |
| 2026-12-30 | en.1 | Fulham v Arsenal | 19% / 24% / 56% | Arsenal 56% (43%–72%) | Arsenal by 1 | 0–1 | Viktor Gyökeres 35% |
| 2026-12-30 | en.1 | Ipswich Town v Chelsea | 29% / 21% / 50% | Chelsea 50% (34%–68%) | Chelsea by 1 | 1–2 | – |
| 2026-12-30 | en.1 | Man Utd v Sunderland | 57% / 22% / 22% | Man Utd 57% (42%–71%) | Man Utd by 1 | 1–0 | Bruno Fernandes 35% |
| 2026-12-30 | en.1 | Newcastle United v Nottingham Forest | 46% / 24% / 31% | Newcastle United 46% (31%–61%) | Draw | 1–1 | – |
| 2027-01-01 | en.1 | Leeds United v Everton | 52% / 24% / 23% | Leeds United 52% (38%–68%) | Leeds United by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Birmingham City v Portsmouth | 51% / 24% / 25% | Birmingham City 51% (37%–66%) | Birmingham City by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Bristol City v West Ham | 24% / 22% / 53% | West Ham 53% (39%–70%) | West Ham by 1 | 0–1 | – |
| 2027-01-01 | en.2 | Burnley v Sheffield United | 42% / 23% / 35% | Burnley 42% (28%–57%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | Derby County v Blackburn Rovers | 44% / 25% / 31% | Derby County 44% (30%–59%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | Middlesbrough v Preston North | 68% / 18% / 14% | Middlesbrough 68% (54%–82%) ★ | Middlesbrough by 3+ | 2–0 | – |
| 2027-01-01 | en.2 | Millwall v Wolverhampton Wanderers | 38% / 26% / 37% | Millwall 38% (24%–52%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | Norwich City v Lincoln City | 65% / 18% / 17% | Norwich City 65% (48%–81%) ★ | Norwich City by 3+ | 2–0 | – |
| 2027-01-01 | en.2 | Southampton v Cardiff City | 62% / 17% / 21% | Southampton 62% (45%–79%) | Southampton by 3+ | 2–1 | – |
| 2027-01-01 | en.2 | Swansea City v Charlton Athletic | 57% / 23% / 21% | Swansea City 57% (42%–72%) | Swansea City by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Watford v Queens Park | 35% / 24% / 41% | Queens Park 41% (27%–57%) | Draw | 1–1 | – |
| 2027-01-01 | en.2 | West Bromwich v Stoke City | 54% / 24% / 22% | West Bromwich 54% (39%–68%) | West Bromwich by 1 | 1–0 | – |
| 2027-01-01 | en.2 | Wrexham v Bolton Wanderers | 57% / 21% / 23% | Wrexham 57% (39%–74%) | Wrexham by 1 | 1–1 | – |
| 2027-01-02 | en.1 | Bournemouth v Villa | 41% / 23% / 36% | Bournemouth 41% (27%–56%) | Draw | 1–1 | Nicolas Jackson 29% |
| 2027-01-02 | en.1 | Arsenal v Ipswich Town | 78% / 14% / 8% | Arsenal 78% (66%–89%) ★ | Arsenal by 3+ | 2–0 | Viktor Gyökeres 51% |
| 2027-01-02 | en.1 | Brentford v Crystal Palace | 61% / 19% / 20% | Brentford 61% (45%–76%) | Brentford by 1 | 2–1 | Jean-Philippe Mateta 17% |
| 2027-01-02 | en.1 | Brighton & v Man Utd | 54% / 21% / 25% | Brighton & 54% (40%–69%) | Brighton & by 1 | 1–1 | Ibrahim Osman 30% |
| 2027-01-02 | en.1 | Liverpool v Coventry City | 69% / 16% / 15% | Liverpool 69% (54%–83%) ★ | Liverpool by 3+ | 2–1 | Dominik Szoboszlai 32% |
| 2027-01-02 | en.1 | Nottingham Forest v Fulham | 48% / 25% / 28% | Nottingham Forest 48% (33%–62%) | Draw | 1–0 | – |
| 2027-01-02 | en.1 | Sunderland v Hull City | 43% / 26% / 31% | Sunderland 43% (29%–57%) | Draw | 1–0 | Timur Tutierov 18% |
| 2027-01-02 | fr.1 | Monaco v OGC Nice | 61% / 19% / 20% | Monaco 61% (46%–76%) ★ | Monaco by 1 | 2–1 | Folarin Balogun 36% |
| 2027-01-02 | fr.1 | ES Troyes v Stade Rennais | 36% / 21% / 43% | Stade Rennais 43% (24%–64%) | Draw | 1–1 | Esteban Lepaul 25% |
| 2027-01-02 | fr.1 | Lorient v AJ Auxerre | 53% / 23% / 24% | Lorient 53% (37%–69%) | Lorient by 1 | 1–0 | – |
| 2027-01-02 | fr.1 | Le Mans v Olympique Lyonnais | 33% / 23% / 44% | Olympique Lyonnais 44% (27%–64%) | Draw | 1–1 | Corentin Tolisso 25% |
| 2027-01-02 | fr.1 | Lille v Strasbourg Alsace | 49% / 24% / 27% | Lille 49% (34%–63%) | Draw | 1–0 | Ayase Ueda 26% |
| 2027-01-02 | fr.1 | Paris v Le Havre | 62% / 21% / 17% | Paris 62% (46%–77%) ★ | Paris by 1 | 1–0 | – |
| 2027-01-02 | fr.1 | Stade Brestois v Olympique de | 40% / 22% / 38% | Stade Brestois 40% (25%–56%) | Draw | 1–1 | Amine Gouiri 28% |
| 2027-01-02 | fr.1 | Toulouse v Angers SCO | 61% / 22% / 17% | Toulouse 61% (45%–76%) ★ | Toulouse by 1 | 1–0 | – |
| 2027-01-03 | en.1 | Chelsea v Newcastle United | 43% / 22% / 35% | Chelsea 43% (27%–59%) | Draw | 1–1 | – |
| 2027-01-03 | en.1 | Man City v Tottenham Hotspur | 62% / 20% / 19% | Man City 62% (47%–76%) ★ | Man City by 1 | 1–0 | Erling Haaland 45% |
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
| 2027-01-03 | it.1 | Inter v US Sassuolo | 80% / 11% / 9% | Inter 80% (67%–91%) ★ | Inter by 3+ | 3–0 | Lautaro Martínez 39% |
| 2027-01-03 | it.1 | Parma Calcio v Napoli | 19% / 23% / 58% | Napoli 58% (44%–74%) | Napoli by 1 | 0–1 | Rasmus Højlund 29% |
| 2027-01-03 | it.1 | Torino v Venezia | 49% / 24% / 27% | Torino 49% (32%–66%) | Draw | 1–0 | – |
| 2027-01-03 | it.1 | Udinese Calcio v Atalanta BC | 26% / 22% / 52% | Atalanta BC 52% (37%–69%) | Atalanta BC by 1 | 1–1 | Gianluca Scamacca 28% |
| 2027-01-05 | en.1 | Arsenal v Brentford | 61% / 21% / 18% | Arsenal 61% (46%–75%) ★ | Arsenal by 1 | 1–0 | Viktor Gyökeres 40% |
| 2027-01-05 | en.1 | Brighton & v Bournemouth | 48% / 23% / 29% | Brighton & 48% (34%–63%) | Draw | 1–1 | Ibrahim Osman 26% |
| 2027-01-05 | en.1 | Everton v Villa | 31% / 25% / 44% | Villa 44% (30%–60%) | Draw | 1–1 | Nicolas Jackson 29% |
| 2027-01-05 | en.1 | Nottingham Forest v Hull City | 58% / 22% / 20% | Nottingham Forest 58% (43%–73%) | Nottingham Forest by 1 | 1–0 | – |
| 2027-01-05 | en.1 | Sunderland v Liverpool | 22% / 23% / 55% | Liverpool 55% (41%–71%) | Liverpool by 1 | 0–1 | Dominik Szoboszlai 23% |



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
| Manchester City FC | +2.80 | 0.13 |
| FC Internazionale Milano | +2.72 | 0.13 |
| Arsenal FC | +2.62 | 0.14 |
| Liverpool FC | +2.47 | 0.13 |
| Sport Lisboa e Benfica | +2.25 | 0.14 |
| Aston Villa FC | +2.20 | 0.13 |
| AS Roma | +2.19 | 0.13 |
| Brighton & Hove Albion FC | +2.10 | 0.13 |
| AFC Bournemouth | +2.08 | 0.13 |
| Brentford FC | +2.07 | 0.14 |
| Club Atlético de Madrid | +2.05 | 0.13 |
| Bayer 04 Leverkusen | +1.99 | 0.13 |
| Juventus FC | +1.96 | 0.14 |
| Chelsea FC | +1.96 | 0.14 |
| Newcastle United FC | +1.95 | 0.14 |
| Como 1907 | +1.95 | 0.13 |
