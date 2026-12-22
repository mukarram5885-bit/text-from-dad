import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** The dad text reply: a single line of at most 160 UTF-8 characters. */
const ENTRY_TEXT = "Show me the math on one page. If it takes two, it is not a plan, it is a feeling.";
const DEFAULT_OUTPUT = "/output/entry.txt";
const LIMIT = 160;

function checkLine(value: string): string {
  if (value.trim().length === 0) {
    throw new Error("Entry text is empty or only whitespace.");
  }
  if (/\r|\n/.test(value)) {
    throw new Error("Entry text is not a single line.");
  }
  if (/[\u0000-\u001f\u007f]/.test(value)) {
    throw new Error("Entry text contains a control character.");
  }
  if (value !== value.trim()) {
    throw new Error("Entry text has leading or trailing whitespace.");
  }
  const length = Array.from(value).length;
  if (length > LIMIT) {
    throw new Error(`Entry text is too long: ${length} characters, limit ${LIMIT}.`);
  }
  return value;
}

function save(path: string, value: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, value, "utf8");
}

const target = process.argv[2] ?? DEFAULT_OUTPUT;
const reply = checkLine(ENTRY_TEXT);
save(target, reply);
