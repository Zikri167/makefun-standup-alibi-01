# Standup Alibi Sprint

[![Standup Alibi Sprint](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Zikri167/makefun-standup-alibi-01/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/Zikri167/makefun-standup-alibi-01/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

A small Node program for the Standup Alibi Sprint bounty on [make.fun](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101). It writes a single one-line excuse for missing morning standup to an output file. The program uses only the Node standard library, runs deterministically with no network access and no API key, and validates that its output is a single line of 1 to 180 characters before writing it.

The output directory comes from the MAKEFUN_OUTPUT_DIR environment variable, falling back to OUTPUT_DIR, then to /output. The program creates the directory if needed and writes entry.txt inside it with no trailing newline.

## Run it

```bash
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```
