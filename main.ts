// Whitespace Squeezer — main.ts
// Node 22, standard library only, no network, deterministic.
//
// The grader starts this program with no arguments. It reads the one file in
// the input directory (/input/<id>.in, or $MAKEFUN_INPUT_DIR when the local
// process driver is used) and writes the normalized bytes to the matching
// output file (/output/<id>.out, or $MAKEFUN_OUTPUT_DIR). Nothing is printed.
//
// require() instead of import: it keeps the entry a CommonJS module, and a
// CommonJS start is measurably cheaper than the ESM loader for a program this
// small (Node 22 runs TypeScript in both forms as it is).

const { mkdirSync, readFileSync, readdirSync, writeFileSync } = require('node:fs');

// Where the grader puts the one input file and where it wants the one output file.
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The only file in the input directory is <id>.in; the answer goes to <id>.out.
const names = readdirSync(inputDir);
let fileName = names[0];
for (let i = 0; i < names.length; i++) {
  if (names[i].endsWith('.in')) {
    fileName = names[i];
    break;
  }
}
const id = fileName.endsWith('.in') ? fileName.slice(0, fileName.length - 3) : fileName;

mkdirSync(outputDir, { recursive: true });

// Read the whole file into one Buffer and normalize it in place: the output is
// never longer than the input, so the write position never passes the read
// position. Only 0x20 (space), 0x09 (tab) and 0x0A (LF) are special; every
// other byte, UTF-8 continuation bytes included, is copied unchanged.
const buf = readFileSync(inputDir + '/' + fileName);
const n = buf.length;
let o = 0;
let pendingSpace = 0; // a run of blanks was seen inside this line
let atLineStart = 1; // nothing but blanks since the start of this line
for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b === 32 || b === 9) {
    if (atLineStart === 0) pendingSpace = 1;
  } else if (b === 10) {
    // Trailing blanks of the line are dropped, then the LF is kept.
    pendingSpace = 0;
    buf[o++] = 10;
    atLineStart = 1;
  } else {
    if (pendingSpace !== 0) {
      buf[o++] = 32;
      pendingSpace = 0;
    }
    buf[o++] = b;
    atLineStart = 0;
  }
}
// A pending run at EOF is trailing blanks of the last line: dropped.

writeFileSync(outputDir + '/' + id + '.out', buf.subarray(0, o));
