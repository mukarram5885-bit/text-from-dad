import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DEFAULT_OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

const DAD_TEXT: string =
  "Do not apologize yet. Send a clear picture of the damage, the store receipt, and the exact online video that convinced you this repair would take ten minutes.";

function validateEntry(text: string): string {
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace-only.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry text must be a single line.");
  }
  const charCount = [...text].length;
  if (charCount > MAX_CHARS) {
    throw new Error(`Entry text exceeds ${MAX_CHARS} characters (${charCount}).`);
  }
  return text;
}

const outputPath: string = process.argv[2] ?? DEFAULT_OUTPUT_PATH;
const entry: string = validateEntry(DAD_TEXT);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, { encoding: "utf8" });
