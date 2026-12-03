# One-Line Office Joke Laugh-Off — make.fun entry

[![competition](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/toirant/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/toirant/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the [One-Line Office Joke Laugh-Off](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single original office joke — one line, 137 characters — to `/output/entry.txt`. The program is fully deterministic: the same fixed line is written on every run, after a built-in validation gate checks it is 1–200 characters, a single line, and not only whitespace.

## The joke

> I asked HR if working from home counted as a commute, and they said only if I count the walk from my bed to my laptop as business travel.

The shortest commute in the world, expensed. HR's deadpan ruling turns a bedroom-to-laptop stroll into business travel — a fresh angle on remote work, not a recycled printer or Monday punchline.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+ (runs TypeScript directly). No dependencies, no network.
