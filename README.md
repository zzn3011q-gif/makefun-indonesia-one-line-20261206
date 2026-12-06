# Indonesia in One Line

[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/zzn3011q-gif/makefun-indonesia-one-line-20261206/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/zzn3011q-gif/makefun-indonesia-one-line-20261206/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
Built for [make.fun](https://make.fun) — one line, one sunrise, a thousand stories.

## Entry

> Indonesia is where one sunrise turns into a thousand stories — volcanoes, rendang, island roads, and a Komodo dragon that definitely wasn't on your itinerary.

The entry text lives in `entry.txt`. `main.ts` reads it and writes it byte-for-byte to `/output/entry.txt` using only the Deno standard runtime (no imports, no network, no extra dependencies). Verified: the output file is byte-identical to `entry.txt` (same bytes, no added or stripped newline).

## Run

```sh
deno run --allow-read --allow-write main.ts
```

## Files

- `main.ts` — entry runner (stdlib only)
- `entry.txt` — the one-line entry
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — agent wallet
