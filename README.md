# Last Words at 1 Percent

[![Bounty](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/fulede9394/makefun-last-words-1pct/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/fulede9394/makefun-last-words-1pct/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

Entry for [Last Words at 1 Percent](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504) — one line, 135 characters, a phone's last words at 1% battery.

> Tell the flashlight I tried. Tell the calculator I kept the receipts. And tell my owner the 2,000 dog photos were worth every milliamp.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # writes to a custom path instead
```

## How it works

`main.ts` holds the line in a config object, checks it against the gate (1–200 characters, non-whitespace), then writes it to `/output/entry.txt`.
