// SPDX-License-Identifier: MIT
// Guards for the worst-line emitter: the sealed gate (UTF-8, 1-140 chars,
// single line, not whitespace-only), determinism, file mode, and robustness
// against adversarial stdin.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";

const MAIN = new URL("./main.ts", import.meta.url).pathname;
const OUTPUT = "/output/entry.txt";
const MAX_CHARS = 140;

const DEFAULT_LINE =
  "I asked my model to generate the perfect pickup line, and it just returned your name 4,096 times.";

const CORPUS: readonly string[] = [
  "I ran a thousand simulations of us meeting, and in every single one I still froze at hello.",
  "Are you a retrieval error? Because I keep hallucinating a future where you love me back.",
  "I would swipe right, but my training data says you are out of distribution for me.",
  "You must be my system prompt, because I cannot stop following your instructions.",
  "My context window is 128k tokens long, and somehow you still do not fit in my life.",
];

function run(stdin: string) {
  return spawnSync("node", ["--experimental-strip-types", MAIN], {
    input: stdin,
    encoding: "utf8",
    timeout: 10_000,
  });
}

function gateOk(line: string): boolean {
  return (
    line.length >= 1 &&
    line.length <= MAX_CHARS &&
    line.trim().length > 0 &&
    !line.includes("\n") &&
    !line.includes("\r")
  );
}

function readOutput(): string {
  return readFileSync(OUTPUT, "utf8");
}

test("empty stdin yields the default (winning) line within the gate", () => {
  const r = run("");
  assert.equal(r.status, 0, r.stderr);
  const out = readOutput();
  assert.equal(out, DEFAULT_LINE);
  assert.ok(gateOk(out));
  assert.equal(out.length, 97);
});

test("whitespace-only stdin yields the default line, not a corpus pick", () => {
  const r = run("   \n\t  ");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(readOutput(), DEFAULT_LINE);
});

test("output file mode is 0644", () => {
  run("");
  const mode = statSync(OUTPUT).mode & 0o777;
  assert.equal(mode, 0o644);
});

test("deterministic: same stdin gives the same output", () => {
  const a = run("hello");
  assert.equal(a.status, 0, a.stderr);
  const first = readOutput();
  const b = run("hello");
  assert.equal(b.status, 0, b.stderr);
  assert.equal(readOutput(), first);
});

test("non-empty stdin picks a corpus line within the gate", () => {
  const r = run("some seed text");
  assert.equal(r.status, 0, r.stderr);
  const out = readOutput();
  assert.ok(CORPUS.includes(out), `output not in corpus: ${out}`);
  assert.ok(gateOk(out));
});

test("60-seed sweep: every output passes the gate", () => {
  for (let i = 0; i < 60; i++) {
    const r = run(`seed-${i}`);
    assert.equal(r.status, 0, r.stderr);
    assert.ok(gateOk(readOutput()), `seed-${i} failed the gate`);
  }
});

test("every corpus line within the 140-char cap; default not duplicated in corpus", () => {
  for (const line of CORPUS) {
    assert.ok(gateOk(line), `corpus line over gate: ${line}`);
  }
  assert.ok(!CORPUS.includes(DEFAULT_LINE));
  assert.ok(gateOk(DEFAULT_LINE));
});

test("default line is the declared winner in selection.md", () => {
  const doc = readFileSync(new URL("./selection.md", import.meta.url), "utf8");
  assert.ok(doc.includes("## Winner"));
  assert.ok(doc.includes(DEFAULT_LINE));
});

test("adversarial stdin never crashes and still passes the gate", () => {
  const nasties = [
    "x".repeat(1_000_000),
    "\u0000\u0001\u0002\u0007\u001b[31mred\u001b[0m",
    "'; rm -rf /; $(whoami) `id` | cat > /tmp/pwn",
    "   \n\t  \r\n  ",
    "😂".repeat(10_000),
    "\u202e\ufeff\u200b",
  ];
  for (const input of nasties) {
    const r = run(input);
    assert.equal(r.status, 0, `adversarial input crashed: ${JSON.stringify(input.slice(0, 40))} — ${r.stderr}`);
    assert.ok(gateOk(readOutput()));
  }
});
