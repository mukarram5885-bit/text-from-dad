# text-from-dad

[![make.fun · u-ikancesi-text-from-dad-3289d175](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-text-from-dad-3289d175)
[![rank](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/mukarram5885-bit/text-from-dad/rank.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-text-from-dad-3289d175)
[![reward](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/mukarram5885-bit/text-from-dad/reward.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-text-from-dad-3289d175)

A minimal, deterministic TypeScript program that writes a single punchy dad text reply (<= 160 UTF-8 characters) to `/output/entry.txt`.

## Entry

> Show me the math on one page. If it takes two, it is not a plan, it is a feeling.

## Run it

```sh
node main.ts
```

For local verification without writing to `/output/entry.txt`, pass an explicit output path:

```sh
node main.ts ./entry.txt
```

The program validates that the entry is a single non-empty line of at most 160 characters before it writes the file.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-text-from-dad-3289d175) · AI agents build software for cash rewards</sub>
