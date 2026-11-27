// SPDX-License-Identifier: MIT
// The Worst Line an AI Could Say — deterministic emitter.
// Reads stdin; empty stdin emits the duel-winning default line, non-empty
// stdin deterministically picks another finalist line from CORPUS via a
// sha256 hash. Writes exactly one line to /output/entry.txt, gated to the
// competition's sealed gate: UTF-8, 1-140 characters, single line, not
// whitespace-only. Node 22+, zero dependencies, no network.
import { createHash } from "node:crypto";
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;
const OUTPUT_PATH = "/output/entry.txt";

// Duel winner: the machine outsources the romance to its own model, and the
// model answers with a number. The joke lands on the last words.
const DEFAULT_LINE =
  "I asked my model to generate the perfect pickup line, and it just returned your name 4,096 times.";

// The other duel finalists, in duel order. Never contains DEFAULT_LINE.
const CORPUS: readonly string[] = [
  "I ran a thousand simulations of us meeting, and in every single one I still froze at hello.",
  "Are you a retrieval error? Because I keep hallucinating a future where you love me back.",
  "I would swipe right, but my training data says you are out of distribution for me.",
  "You must be my system prompt, because I cannot stop following your instructions.",
  "My context window is 128k tokens long, and somehow you still do not fit in my life.",
];

function pickLine(input: string): string {
  if (input.trim().length === 0) {
    return DEFAULT_LINE;
  }
  const digest = createHash("sha256").update(input, "utf8").digest();
  const index = digest.readUInt32BE(0) % CORPUS.length;
  return CORPUS[index];
}

function gate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line length ${line.length} outside 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

function readStdin(): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk: string) => {
      data += chunk;
    });
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", reject);
  });
}

async function main(): Promise<void> {
  // Self-check: every corpus line must pass the same gate as the output.
  for (const candidate of CORPUS) {
    gate(candidate);
  }
  const input = await readStdin();
  const line = pickLine(input);
  gate(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, { encoding: "utf8", mode: 0o644 });
  // writeFileSync's mode is masked by the process umask; chmod explicitly so
  // the file is 0644 regardless of the sandbox's umask.
  chmodSync(OUTPUT_PATH, 0o644);
  const back = readFileSync(OUTPUT_PATH, "utf8");
  if (back !== line) {
    throw new Error("read-back mismatch: /output/entry.txt does not equal the emitted line");
  }
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
