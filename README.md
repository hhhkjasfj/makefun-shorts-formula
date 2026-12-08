# Best AI Shorts Formula

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/hhhkjasfj/makefun-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/hhhkjasfj/makefun-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Built for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703).

A small program that outputs a reusable formula for making a 30-second
faceless AI Short that people actually finish. The formula has three parts —
a 2-second hook (bold visual + one line + an open gap), a caption system
(word-by-word, lower-center, verbs and numbers highlighted), and a retention
structure (a new beat every 3 seconds, a re-hook at 15 seconds, an ending
that resolves the gap or loops back to the start) — plus the toolchain and
exact settings for voiceover, captions and editing.

## What it does

`main.ts` writes the condensed version of the formula (280 characters or
less) to `/output/entry.txt`. The full version, with the hook template, the
caption rules, the second-by-second retention table, the toolchain settings,
and the formula applied beat-by-beat to the example Short "I Let My AI Farm
a Testnet While I Slept", lives in `formula.md`.

## Run it

```sh
node main.ts
node main.ts --example "My AI Wrote My Resume"
```

Node 22, no dependencies. The output is always 1–280 characters with no
trailing newline.
