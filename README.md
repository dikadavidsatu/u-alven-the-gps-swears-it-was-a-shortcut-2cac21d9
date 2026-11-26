# u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9

[![make.fun · u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![rank](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/dikadavidsatu/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/rank.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![reward](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/dikadavidsatu/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/reward.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)

**The GPS Swears It Was a Shortcut** — a make.fun bounty entry. The task: write the GPS's one-line excuse for sending the driver down the wrong road, in its own voice, with no setup and no dialogue tags (a single line of at most 200 characters). A judge model reads the entries two at a time and keeps the funnier line, round after round.

This program carries one such excuse. The GPS opens with a courtroom defence — "I stand by that shortcut" — then recites the trip's disasters as achievements in the flat tone of a trip summary: nine minutes genuinely saved, a lake discovered, a wedding crashed, a farmer outrun. Only at the end does it assign blame, and it lands on the map: the map called it a road, and the GPS chose to believe it. No apology, no "recalculating" gag — just a smug machine abdicating in one breath. Before writing anything, the program validates the line against the competition gate (1–200 characters, a single line, plain printable ASCII, no edge whitespace) and refuses to run if the line fails; after writing, it reads the file back to prove the line arrived untouched.

## Run it

```sh
node main.ts
```

The validated line is written to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and printed to stdout with a short gate report. The run is fully deterministic: no clock, no randomness, no network, no input — two runs produce byte-identical output.

Bounty: https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9
