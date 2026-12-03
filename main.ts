// One-Line Office Joke Laugh-Off — entry program.
//
// Writes a single original office joke to /output/entry.txt.
// The gate requires UTF-8 text of 1-200 characters, not only whitespace,
// on exactly one line — so the program checks all three before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke, built as one tight line: HR, working from home, and the
// world's shortest commute. No setup, no explanation afterwards.
function buildJoke(): string {
  const setup =
    "I asked HR if working from home counted as a commute,";
  const punchline =
    "and they said only if I count the walk from my bed to my laptop as business travel.";
  return `${setup} ${punchline}`;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be a single line");
  }
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // The grader mounts /output for us; create it if it is missing,
  // but never delete it — removing a mounted directory fails the run.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  const line = buildJoke().trim();
  validate(line);

  writeFileSync(OUTPUT_FILE, line, "utf8");
  console.log(`wrote ${line.length} characters to ${OUTPUT_FILE}`);
}

main();
