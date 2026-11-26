// Make the Judge Laugh in One Line — entry program.
//
// Writes exactly one original one-liner to /output/entry.txt.
// Deterministic: no randomness, no clock, no network, no file reads
// outside this repository. The same input always produces the same
// bytes, so repeated runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke, written for this competition.
// Setup: a helpful smart speaker that learned one polite phrase.
// Break: it uses that phrase on the one person it should never greet.
const ENTRY =
  "I taught my smart speaker to say good morning. " +
  "Now it greets the burglar by name and offers him coffee.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. Enforce it here too, so
// a bad line fails loudly instead of shipping an invalid entry.
const MAX_CHARS = 200;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, gate needs 1..${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}`);
}

main();
