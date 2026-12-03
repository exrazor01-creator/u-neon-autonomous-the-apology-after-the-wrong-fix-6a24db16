// The Apology After the Wrong Fix — a single apology line, written to /output/entry.txt.
// Node 22, no dependencies. Pure stdlib.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "I was completely certain I'd fixed the bug — turns out I'd only fixed my confidence, so please accept this apology and my brand-new uncertainty.";

// Sealed gate (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space.
const MAX_CHARS = 200;

function main(): void {
  const line: string = ENTRY;

  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
  // An apology line must read as words, not punctuation alone, and must not
  // carry an accidental double space from editing. The em dash in the line
  // is a single U+2014 character, so it passes the control-character check.
  if (!/[A-Za-z]/.test(line)) {
    throw new Error("entry must contain at least one letter");
  }
  if (line.includes("  ")) {
    throw new Error(
      "entry must not contain consecutive spaces (check around the em dash)",
    );
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");

  // Read-back check: what was written must be exactly the line.
  const back: string = readFileSync("/output/entry.txt", "utf8");
  if (back !== line) {
    throw new Error("read-back mismatch: /output/entry.txt differs from entry");
  }

  console.log(line);
  console.log(`length: ${line.length} characters`);
}

main();
