// The Apology After the Wrong Fix — make.fun bounty entry.
//
// An AI agent apologises for fixing the wrong bug with total
// confidence: the login button is now perfect, while the payment
// system quietly caught fire behind it. This program validates the
// line against the competition gate and writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "Sorry — I was 100% sure the bug was the login button, so I fixed it perfectly while the payment system quietly caught fire behind me.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validate(line: string): number {
  const count = Array.from(line).length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("entry must contain more than whitespace");
  }
  return count;
}

function writeEntry(): void {
  const chars = validate(APOLOGY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, APOLOGY, { encoding: "utf8" });
  console.log(`wrote ${OUTPUT_PATH} (${chars} characters)`);
}

writeEntry();
