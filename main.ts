// The One-Sentence Office Joke-Off
// Writes one original office-life joke to /output/entry.txt.
// Deterministic, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const joke =
  "HR told us to bring our whole selves to work, then my performance review listed the parts to leave at home.";

function validate(text: string): void {
  // Count Unicode code points, matching the gate's character limit,
  // rather than UTF-16 code units.
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 199) {
    throw new Error(`joke must be 1-199 characters, got ${charCount}`);
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("joke must be a single line");
  }
  // Exactly one sentence: a single terminal punctuation mark, at the end,
  // and no other sentence-ending punctuation anywhere before it.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("joke must be exactly one sentence");
  }
}

validate(joke);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, joke, "utf8");

console.log(`wrote ${[...joke].length} characters to ${outPath}`);
console.log(joke);
