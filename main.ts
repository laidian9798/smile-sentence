// One sentence that makes a stranger smile
// make.fun bounty: u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
//
// This program writes one sentence to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You have survived every single worst day of your life so far — that's a perfect record, and nobody's even thrown you a parade.";

// Why this line: it reframes the reader's whole life as an
// undefeated streak — "survived every single worst day so far"
// is genuine warmth (you made it through all of them), and the
// punchline, "nobody's even thrown you a parade", turns that
// survival into a joke about being uncelebrated. Warmth first,
// wit second, original angle: no greeting-card cliché, no
// advice, just a record nobody bothered to celebrate. It reads
// as one sentence spoken to a stranger, and it works on anyone,
// whatever their worst day was.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space, one sentence, no links and
// no wallet addresses. Fail loudly instead of writing an invalid entry.
const MAX_CHARS = 280;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: must be 1-${MAX_CHARS} non-blank characters, got ${LINE.length}`,
  );
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry line fails the gate: links and wallet addresses are not allowed");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Self-check: read the file back and confirm it is byte-for-byte
// the line above, with no trailing newline added. A mismatch here
// means the entry on disk is not the entry that passed the gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("self-check failed: /output/entry.txt does not match the entry line");
}
console.log(`wrote /output/entry.txt (${LINE.length} characters, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
