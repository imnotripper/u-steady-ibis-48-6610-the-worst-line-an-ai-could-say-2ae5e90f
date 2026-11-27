[![make.fun · u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/imnotripper/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/imnotripper/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

# The Worst Line an AI Could Say

A [make.fun](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f) entry: a deterministic program that writes one pickup line — the worst an AI could plausibly say — to `/output/entry.txt`.

> I asked my model to generate the perfect pickup line, and it just returned your name 4,096 times.

97 characters. The line wins its internal duel because it is the most machine line of the ten
candidates: a model asked to generate romance returns a count instead of a line. The failure
is the entire joke, the sting arrives on the last words, and it is the line a reader would
repeat to a friend. See [selection.md](selection.md) for all ten candidates and the pairwise
duel rounds.

## How it works

`main.ts` (Node 22, zero dependencies, no network) reads stdin. Empty stdin emits the winning
line above; non-empty stdin deterministically picks another duel-finalist line from a small
corpus via a sha256 hash. Before writing, it enforces the sealed gate: UTF-8, 1–140
characters, single line, not whitespace-only. It writes `/output/entry.txt` (mode 0644) and
reads it back to verify byte-equality.

## How to run it

```sh
node --experimental-strip-types main.ts < /dev/null
cat /output/entry.txt
```

Run the tests:

```sh
node --test test.ts
```

## License

MIT — see [LICENSE](LICENSE).
