import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I tell myself I will get up on the second alarm, the one set for 6:47 because 6:45 felt too official, and that today I will finally stop negotiating with the snooze button like it is a landlord who might let me stay.";

const MAX_CODE_POINTS = 240;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR: anything that can break a line.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/u;

function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > MAX_CODE_POINTS) {
    throw new Error(`Sentence must be 1-${MAX_CODE_POINTS} code points, got ${length}.`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("Sentence must not contain line breaks.");
  }
}

function main(): void {
  validate(SENTENCE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
}

main();
