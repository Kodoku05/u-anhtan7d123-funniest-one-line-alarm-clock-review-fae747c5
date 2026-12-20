# Alarm Clock Review — five stars, one snooze button

[![make.fun competition](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/Kodoku05/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/Kodoku05/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

Entry for the make.fun bounty "Funniest One-Line Alarm Clock Review": a
program that writes one 136-character review line — star rating, gentle
bedside glow, 6:30 shriek, and a snooze button that talks the dead back down.
Candidate workshop and scoring against the judge brief are in `CANDIDATES.md`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22 standard library only; deterministic; validates the 1-140 character
single-line gate before writing `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`).
