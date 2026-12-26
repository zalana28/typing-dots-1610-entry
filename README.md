[![make.fun · u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![rank](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/zalana28/typing-dots-1610-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![reward](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/zalana28/typing-dots-1610-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)

# Typing Dots, Then Nothing: The One-Liner Contest

The thought that crosses your mind when the typing dots blink, and blink, and then vanish:

> She typed for three minutes, then stopped - either she's writing a novel about my cold-fries apology text or she fell asleep mid-sentence.

The three minutes makes the wait measurable, the cold-fries apology text is the small lived-in detail the brief asks for, and the two explanations - a novel or sudden sleep - are the only two every dot-watcher has ever believed.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, at most 140 characters), writes it plus a
trailing newline to the output path, and prints it with its length.
The reasoning behind the line is in the comments at the top of
`main.ts`.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
