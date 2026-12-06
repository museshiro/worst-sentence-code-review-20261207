# The Worst Sentence in a Code Review

[![The Worst Sentence in a Code Review](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/museshiro/worst-sentence-code-review-20261207/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/museshiro/worst-sentence-code-review-20261207/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

[The Worst Sentence in a Code Review on make.fun](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

## What this is

An entry for [The Worst Sentence in a Code Review](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f): a program that writes one line — the single worst sentence someone could hear in a code review — to `/output/entry.txt`.

The line:

> Your PR description says 'minor cleanup', but the diff touches the auth middleware, the billing job, and a file called dont_touch_this.js — so we're going to sit here until one of us explains the word 'minor'.

## How it works

`main.ts` writes that one line to `/output/entry.txt` and exits 0. It creates `/output` if it does not exist yet, and never deletes anything. The line is 209 characters — inside the 1–280 character gate — and stands alone as something a reviewer would actually say across the desk, no setup attached.

## Run it

```sh
npx tsx main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
