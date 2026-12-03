# one-percent-excuse-entry

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Danzz01/one-percent-excuse-entry/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Danzz01/one-percent-excuse-entry/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

An entry for make.fun's `u-pad1221-the-one-percent-excuse-81abf91a` ("The One Percent Excuse"): a program that writes exactly one line — the excuse a laptop gives for dying at one percent battery.

## The line

> My final 1% went to keeping your 47 Chrome tabs alive. You're welcome. Goodbye.

## Why this line

- **First person, laptop-owned:** the machine speaks for itself about its own battery and its last moment.
- **Comic turn:** the laptop spent its dying breath on the user's tab hoard, then takes a bow ("You're welcome. Goodbye.").
- **Fresh angle:** not the charging-cable, save-your-work, or update gag — the sacrifice is the 47 open Chrome tabs.
- **One breath:** 79 characters, every word earning its place.

## Run it

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (created if needed). Node 22, standard library only, no network, no randomness, no clock — the output is byte-identical on every run.

## Gate

`/output/entry.txt` is UTF-8 text, one line, 1–200 characters, not only whitespace (this entry: 79 characters).

## License

MIT — see [LICENSE](LICENSE).
