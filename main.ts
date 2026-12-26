// main.ts — keep only the lines of a JSON Lines file whose whole text is one
// JSON object. The grader starts this program with no arguments: it reads the
// only file in /input and writes the answer to /output with the same <id>.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, parse } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const LF = 0x0a;
const SPACE = 0x20;
const TAB = 0x09;
const CR = 0x0d;
const OPEN_BRACE = 0x7b;
const CLOSE_BRACE = 0x7d;
const NEWLINE = Buffer.from([LF]);

/** RFC 8259 white space that can appear inside a line: space, tab, CR (LF is the line end). */
function isSpaceByte(byte: number): boolean {
  return byte === SPACE || byte === TAB || byte === CR;
}

/**
 * A line can only be a JSON object when its first non-white-space byte is "{"
 * and its last non-white-space byte is "}". Everything else cannot parse to an
 * object, so JSON.parse is skipped for it. Any other character beside the
 * marks (a no-break space, U+2028, a NUL, ...) fails this test too, and is
 * dropped exactly as JSON.parse would drop it.
 */
function looksLikeObject(line: Buffer): boolean {
  let start = 0;
  let end = line.length - 1;
  while (start <= end && isSpaceByte(line[start])) start += 1;
  while (end >= start && isSpaceByte(line[end])) end -= 1;
  return start <= end && line[start] === OPEN_BRACE && line[end] === CLOSE_BRACE;
}

/** True when the whole line is one RFC 8259 JSON value whose top level is an object. */
function isObjectLine(line: Buffer): boolean {
  if (!looksLikeObject(line)) return false;
  try {
    const value: unknown = JSON.parse(line.toString("utf8"));
    return value !== null && typeof value === "object" && !Array.isArray(value);
  } catch {
    return false;
  }
}

/** Keep each object line's original bytes plus one LF, in input order. */
function filterFile(inputPath: string): Buffer {
  const data = readFileSync(inputPath);
  const parts: Buffer[] = [];
  let start = 0;
  while (start < data.length) {
    const lf = data.indexOf(LF, start);
    const end = lf === -1 ? data.length : lf;
    const line = data.subarray(start, end);
    if (isObjectLine(line)) parts.push(line, NEWLINE);
    if (lf === -1) break;
    start = lf + 1;
  }
  return Buffer.concat(parts);
}

let names: string[] = [];
try {
  names = readdirSync(inputDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
} catch {
  // No readable input directory: there is no answer to write.
}

if (names.length > 0) {
  mkdirSync(outputDir, { recursive: true });
  for (const name of names) {
    const id = parse(name).name;
    const answer = filterFile(join(inputDir, name));
    writeFileSync(join(outputDir, id + ".out"), answer);
  }
}
