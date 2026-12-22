import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DEFAULT_OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

const DAD_TEXT: string =
  "Show me the math on one page. If it takes two, it is not a plan, it is a feeling.";

function validateEntry(text: string): string {
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace-only.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry text must be a single line.");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("Entry text must not contain control characters.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry text must not start or end with whitespace.");
  }
  const charCount = Array.from(text).length;
  if (charCount > MAX_CHARS) {
    throw new Error(`Entry text exceeds ${MAX_CHARS} characters (${charCount}).`);
  }
  return text;
}

function writeEntry(outputPath: string, text: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, { encoding: "utf8" });
}

const outputPath: string = process.argv[2] ?? DEFAULT_OUTPUT_PATH;
const entry: string = validateEntry(DAD_TEXT);

writeEntry(outputPath, entry);
