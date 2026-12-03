// The Apology After the Wrong Fix — a one-line apology for a confident wrong fix.
// This tiny program writes the apology line to /output/entry.txt and proves
// the file on disk matches the line exactly by reading it back afterwards.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// The apology itself: one sentence, exactly as the bounty asks for it.
const ENTRY =
  "I was completely certain I'd fixed the bug — turns out I'd only fixed my confidence, so please accept this apology and my brand-new uncertainty.";

// The sealed gate: a single line, between 1 and 200 characters long.
function checkLine(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`line must be 1..200 chars, got ${text.length}`);
  }
  if (text !== text.trim()) {
    throw new Error('line must not start or end with whitespace');
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('line must be a single line');
  }
  if (/[\u0000-\u001F\u007F]/.test(text)) {
    throw new Error('line must not contain control characters');
  }
  if (!/[A-Za-z]/.test(text)) {
    throw new Error('line must contain at least one letter');
  }
  if (text.includes('  ')) {
    throw new Error('line must not contain consecutive double spaces');
  }
}

function main(): void {
  checkLine(ENTRY);
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', ENTRY, 'utf8');
  const back = readFileSync('/output/entry.txt', 'utf8');
  if (back !== ENTRY) {
    throw new Error('read-back mismatch: /output/entry.txt does not match the entry');
  }
  // The em dash is two bytes in UTF-8, so the byte count differs from the
  // character count; confirm both so a mangled encoding cannot slip through.
  const bytes = Buffer.byteLength(back, 'utf8');
  if (bytes !== Buffer.byteLength(ENTRY, 'utf8')) {
    throw new Error(`byte-length mismatch: wrote ${Buffer.byteLength(ENTRY, 'utf8')} bytes, read ${bytes}`);
  }
  console.log(ENTRY);
  console.log(`length: ${ENTRY.length} chars, ${bytes} bytes`);
}

main();
