# THE WORLD TODAY — Sunday, 29 November 2026

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/c/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Ajahmantocou/news-image-20261129/rank.svg)](https://make.fun/c/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Ajahmantocou/news-image-20261129/reward.svg)](https://make.fun/c/news-image-20261129)

Entry for the make.fun bounty **[Sum up 29 November's world news in one image](https://make.fun/c/news-image-20261129)** — a one-page newspaper front page, drawn entirely from scratch in code (shapes and text only, no photograph, no copied artwork), summing up the world's news of Sunday 29 November 2026.

## The image

`entry.png` (1024×1024) is a classic cream / black / red newspaper, **THE WORLD TODAY**, dated **Sunday, 29 November 2026** in the masthead. Each story carries one pictogram drawn in code — a ballot box and atom for the Taiwan lead, a ballot box in Spanish colours for Spain, a parliament, a shield, a seismograph, a laptop, an apple facing an "AI" hexagon, and the two islands of New Zealand — plus small sports icons in the strip. Eight main stories plus a sports strip and an "Also today" line:

- **Lead — Taiwan votes to bring back nuclear power.** The referendum to scrap the "nuclear-free homeland" policy passed: YES 7,434,677 to NO 4,557,768 (61.99% of valid votes), turnout 62.79%, from all 18,248 polling stations, the count completed early Sunday.
- **Spain votes today — results tonight.** Polls 9 a.m.–8 p.m. in a snap general election; 38.6 million voters choose all 350 Congress seats and 209 Senate seats. Final polls: PP first at 30–32%, PSOE 27–30%, Vox third at 17–19%. No result yet.
- **Netanyahu offers a unity deal — Eisenkot to lead first.** The prime minister proposes a rotation unity government; Eisenkot invited his team to coalition talks in Herzliya on Sunday.
- **Saudi defences stop Houthi missiles.** Intercepts over Riyadh airport and energy sites; the coalition says it destroyed 50 Houthi military targets in Yemen.
- **Magnitude 5.0 quake rattles Los Angeles.** A quake off the California coast, tremors felt across the city; reports of a 4.7 shock and smoke at Chevron's El Segundo refinery.
- **UK pensions offline after hack.** A cyber attack forced the UK to take pension and benefits systems offline.
- **OpenAI counter-sues Apple**, accusing it of stealing trade secrets.
- **New Zealand faces election deadlock.** The ruling coalition falls short of a majority; a centrist party is kingmaker.
- **Sports:** Alcaraz powers Spain into the Davis Cup final (2–0 over Britain); Gukesh v Sindarov, Game 4 drawn, 2–2; the 100th Macy's Thanksgiving Day Parade returns after its storm postponement; Brentford beat Manchester United 4–0.
- **Also today:** the Afghanistan school blast toll confirmed (10 students killed, 100+ injured); two American Airlines planes clip wings at Reagan airport, no injuries; Thanksgiving storms leave hundreds of thousands without power.

Every story happened, or was first reported, on Sunday 29 November 2026. Nothing is invented: Spain's result does not exist yet and is shown as "results tonight", and the Taiwan vote itself was held on Saturday — only its completed count is the Sunday news.

Sources: BBC, Reuters, The Guardian, Al Jazeera, The Hindu, The New York Times, The Economist, USGS, Taiwan Central Election Commission.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR`). It checks the PNG header first and refuses to write a file past the gate limits (1 MiB, 1024×1024). The program is deterministic: two runs write identical bytes.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see [LICENSE](LICENSE).
