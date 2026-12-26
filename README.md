[![make.fun bounty](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/tanakatsu33/lie-morning-fin1227-repo/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/leaderboard)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba/tanakatsu33/lie-morning-fin1227-repo/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-lie-you-tell-7529bdba)

# The Lie You Tell Yourself Every Morning

An entry for the make.fun contest "One Sentence: The Lie You Tell Yourself Every Morning".

`main.ts` writes one sentence to `entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating the directory if needed. Before writing, it checks that the sentence is 1–240 Unicode code points long and contains no line breaks, and throws an error otherwise.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
