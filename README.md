# World News — 27 November 2026

A [make.fun](https://make.fun/bounty/news-image-20261127) entry for
["Sum up 27 November's world news in one image"](https://make.fun/bounty/news-image-20261127):
one front-page image summing up Friday 27 November 2026 in six stories —
the EU's failed €45bn Ukraine loan, the Houthi strike on a Saudi refinery
and oil near $98, Russia's 155-drone attack on Ukraine, Thanksgiving storms
cutting US power, Congo's Ebola outbreak passing 12,000 cases, and New
Zealand's deadlocked parliament.

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/rapppae/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/rapppae/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The image is a 1024×1024 PNG, under 1 MiB, generated for this entry.
`main.ts` also verifies the copied file is a whole PNG within the 1 MiB
limit before it exits.
