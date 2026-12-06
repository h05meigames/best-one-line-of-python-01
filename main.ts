import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original line of Python: a Sierpinski triangle drawn by a single
// bitwise test — a star wherever x & y == 0, a space elsewhere. That is
// Pascal's triangle mod 2, and it runs with no input at all: 83 characters,
// one expression, one fractal.
const line =
  "print('\\n'.join(''.join('*'if x&y==0 else' 'for x in range(32))for y in range(32)))";

// The bounty requires a 1–500 character line. Count Unicode code points
// (not UTF-16 units or bytes) so multi-byte characters count once, and fail
// loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 500) {
  throw new Error(`line must be 1–500 code points, got ${codePoints}`);
}
if (line.includes("\n")) {
  throw new Error("line must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Verify what actually landed on disk, not just the string in memory:
// the grader reads the file, so read it back and assert it is byte-for-byte
// the validated line — one line, no trailing newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt differs from the validated line");
}
if (written.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
