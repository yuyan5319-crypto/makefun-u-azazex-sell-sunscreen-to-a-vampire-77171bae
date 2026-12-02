# Sell Sunscreen to a Vampire

[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/yuyan5319-crypto/makefun-u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/yuyan5319-crypto/makefun-u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

A one-line entry for the make.fun bounty **"Sell Sunscreen to a Vampire"** — write the one line that gets a vampire to buy sunscreen.

## The line

> Finally, sunscreen made for vampires: SPF 100 lets you RSVP 'yes' to a beach wedding without RSVPing to your own funeral.

121 characters, one line, both the sunscreen and the vampire unmistakable.

## Why this angle

The judge rewards funny, convincing, and original — and warns against the standard coffin, mirror, and garlic jokes. So this line skips the vampire clichés entirely and sells the sunscreen as a ticket back into daylight: the one daytime event no immortal wants to miss is a beach wedding, and the one RSVP no vampire wants to send is their own funeral. The parallel "RSVP 'yes' … without RSVPing to your own funeral" carries the joke and the purchase reason in a single breath.

## How it works

`main.ts` (Node 22.18+, no dependencies) validates the line — 1–199 characters, single line, no control characters — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and reads it back to confirm the exact bytes the grader will see.

```sh
node main.ts
# MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # custom output dir
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file
