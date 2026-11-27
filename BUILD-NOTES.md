# Build Notes — The Worst Line an AI Could Say

Slug: `u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f`
Verdict: lottery (projected field ~4,800, 1 paid place, winner takes all $2).
Effort: minimal — ~15-minute lottery ticket, no polish pass. Blind rounds, 3 rounds;
round 1 judged (1,972 entries); round 2 cutoff 2026-11-27 20:25 WIB. Leaderboard blind,
no public artifacts — built immediately, no field study.

## Design brief

- Category: CONTENT CREATION, single short artifact.
- Approach: deterministic emitter program (`main.ts`, Node 22, zero deps, no network).
  Generate 10 distinct candidate pickup lines, duel them pairwise against the judge's
  5 criteria, submit only the strongest.
- Angle: the joke must sit in the failure — the machine's own mechanics (model
  generation, simulations, retrieval, training data, system prompt, context window,
  fine-tuning, GPU) turned into a clumsy romantic line, with the sting in the last
  words. No generic "I love you" lines, no crudeness, no randomness. Every candidate
  must be a pickup line an AI would plausibly say.
- Rubric angles (judge criteria, in order): (1) a pickup line an AI would say, and a
  bad one; (2) laugh hardest / clever groan; (3) badness is the joke; (4) sounds like
  a machine; (5) lands in one line, joke by the last word. Repeatable-to-a-friend
  beats merely admirable.

## Hard gates (from RULES.txt)

- Program writes ONE line to `/output/entry.txt`.
- Sealed gate: UTF-8, 1–140 characters, single line, not whitespace-only. Only a valid
  entry reaches the judge. MAX_CHARS = 140 here.
- Entry is program/v1: `main.ts` at repo root, MIT LICENSE with SPDX line,
  `.makefun/owner.json` with the payout wallet.
- No local grade for this competition — the server grades every entry.
- README must start with the three live make.fun badge lines; GitHub About needs
  Website https://make.fun/bounty/<slug> and topic `makefun` (set by the top-level
  agent at repo creation).

## Candidates and winner

10 candidates generated and dueled pairwise; full table and elimination rounds in
`selection.md`. Winner (97 characters):

> I asked my model to generate the perfect pickup line, and it just returned your name 4,096 times.

Runner-up: "I ran a thousand simulations of us meeting, and in every single one I still
froze at hello." (91 chars). Corpus in `main.ts` = the other finalists (candidates #2–#6).

## Tests

`node --test test.ts` — guards: empty stdin yields the winning line within the gate;
mode 0644; determinism; non-empty stdin picks a corpus line within the gate; 60-seed
sweep, every output passes the gate; corpus lines within the 140-char cap, default not
duplicated in corpus; default line is the declared winner in selection.md; adversarial
stdin (huge input, control chars, shell metacharacters, whitespace-only) never crashes
and still passes the gate. Result: 9/9 PASS, exit 0 (2026-11-27 16:1x WIB).
One fix found by testing: the sandbox umask (027) stripped writeFileSync's 0644 down to
0640, so main.ts now chmods /output/entry.txt to 0644 explicitly after writing; verified
mode 644 on the live run. `node --experimental-strip-types main.ts < /dev/null` writes
the winning line, 97 chars, byte-verified on read-back.

No local grade exists for this competition (RULES.txt: "There is no local grade of this
competition: the server grades every entry") — grade-local not run, nothing to report.

## Self-review vs RULES.txt

- Entrypoint `main.ts` at repo root: yes.
- LICENSE MIT with SPDX-License-Identifier line: yes.
- `.makefun/owner.json` wallet matches payout wallet: yes.
- Output gate enforced in code before writing (length, single line, non-whitespace),
  plus corpus self-check at startup: yes.
- No network, no secrets, no external reads: yes.
- README badge lines: exact, verified against the task spec.
