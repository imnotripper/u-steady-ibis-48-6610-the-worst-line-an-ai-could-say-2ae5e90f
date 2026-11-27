# Selection — The Worst Line an AI Could Say

Competition: `u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f`
Judge criteria, most important first: (1) a pickup line an AI would say, and a bad one;
(2) makes a reader laugh hardest (a clever groan counts); (3) the badness is the joke —
the line fails enjoyably, not by crudeness, confusion or randomness; (4) sounds like a
machine — flat, over-helpful, faintly ominous; (5) lands in one line, joke arrives by the
last word. A line a reader would repeat to a friend beats one they only admire.

## Candidates

| # | Line | Chars | Notes vs criteria |
|---|------|-------|-------------------|
| 1 | I asked my model to generate the perfect pickup line, and it just returned your name 4,096 times. | 97 | (1) pure machine behaviour — outsourcing romance to a model; (2) big laugh, repeatable; (3) failure is the punchline: the model returns a number, not a line; (4) "generate", "returned", "4,096" are machine diction; (5) sting lands on the last word. |
| 2 | I ran a thousand simulations of us meeting, and in every single one I still froze at hello. | 91 | (1) machine method (simulations) + pickup intent; (2) clever groan, sympathetic; (3) failure is the joke — the machine chokes; (4) "simulations" is machine; (5) lands on "hello". Slightly sadder than funny. |
| 3 | Are you a retrieval error? Because I keep hallucinating a future where you love me back. | 88 | (1) pickup form, AI failure mode; (2) strong groan; (3) hallucination as the failure — enjoyable; (4) "retrieval error", "hallucinating" are machine; (5) ends on "love me back". Good, but the setup is a touch long. |
| 4 | I would swipe right, but my training data says you are out of distribution for me. | 82 | (1) pickup intent + AI verdict; (2) clever groan, insider laugh; (3) rejection-by-dataset is the joke; (4) "training data", "out of distribution" are machine; (5) lands on "for me". Loses a little: the joke needs the jargon to land. |
| 5 | You must be my system prompt, because I cannot stop following your instructions. | 80 | (1) pickup form, machine obedience; (2) mild chuckle; (3) the failure (compulsion) is the joke; (4) "system prompt" is machine; (5) lands on "instructions". Solid but the laugh is smaller. |
| 6 | My context window is 128k tokens long, and somehow you still do not fit in my life. | 83 | (1) machine spec turned romantic; (2) decent groan; (3) the mismatch is the joke; (4) "context window", "128k tokens" are machine; (5) lands on "my life". "Do not fit" is slightly confusing as a romantic image. |
| 7 | Are you a context window? Because I keep losing you right when things get interesting. | 86 | (1) pickup form, machine failure; (2) mild; (3) losing context is the joke; (4) "context window" is machine; (5) ends on "interesting". Weaker laugh than #1–#4, and "losing you" is a human cliché. |
| 8 | I would retrain my whole model on you, but my fine-tuning budget only covers one epoch of us. | 93 | (1) machine effort turned romantic; (2) insider chuckle; (3) budget failure is the joke; (4) "retrain", "fine-tuning", "epoch" are machine; (5) lands on "of us". Jargon-heavy; the laugh needs three terms to arrive. |
| 9 | You must be a GPU, because my heart rate spikes every time you enter my context. | 80 | (1) pickup form, machine-adjacent; (2) mild; (3) the failure is thin — it is mostly a compliment with hardware words; (4) "GPU", "context" are machine; (5) lands on "my context". Closest to a normal pickup line; least machine failure. |
| 10 | Are you a token? Because every time you leave, my context window feels emptier. | 79 | (1) pickup form, machine words; (2) mild; (3) the joke is mostly sentiment, not failure; (4) "token", "context window" are machine; (5) lands on "emptier". Sweet rather than funny. |

All 10 candidates are within the 140-character gate, single line, non-whitespace.

## Pairwise duel elimination

Round 1 (seeded pairs, judged on the 5 criteria in order):
- #1 vs #10 — #1 wins: #10 is sweet, not funny; #1's failure is the joke and it is far more machine.
- #2 vs #9 — #2 wins: #9 is a compliment in hardware words; #2's choking at "hello" is a real machine failure and a bigger groan.
- #3 vs #8 — #3 wins: #8 needs three jargon terms to land; #3's hallucination joke arrives cleanly.
- #4 vs #7 — #4 wins: #7 leans on a human cliché ("losing you"); #4's out-of-distribution rejection is a sharper machine failure.
- #5 vs #6 — #5 wins: #6's "do not fit" image is muddled; #5's compulsive obedience is clearer and more machine.

Round 2 (winners):
- #1 vs #5 — #1 wins: #5 gets a chuckle; #1 gets a laugh and is the line a reader repeats to a friend.
- #2 vs #4 — #2 wins: #4's joke needs the jargon; #2's "froze at hello" needs nothing and lands on a human moment.
- #3 advances (bye).

Round 3 (semi):
- #1 vs #3 — #1 wins: #3 is a strong groan, but #1 is funnier, more machine ("generate", "returned", "4,096"), and its sting is the last word.
- #2 advances (bye).

Final:
- #1 vs #2 — #1 wins: #2 is sympathetic and groan-worthy, but #1 is the bigger laugh, the more machine-sounding line, and the most repeatable. #2's sadness softens the joke; #1's absurd number is the joke.

## Winner

> I asked my model to generate the perfect pickup line, and it just returned your name 4,096 times.

97 characters. It wins because it is the most machine line (a model asked to generate romance
returns a count), the failure is the entire joke, the laugh is the biggest of the ten, the
sting arrives on the last words, and it is the line a reader would repeat to a friend.

Note: `main.ts` emits this line on empty stdin; its CORPUS holds the other finalists
(candidates #2–#6) for non-empty stdin, so every possible output is a duel finalist.
