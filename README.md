# JSONL object filter

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/lanche1234/makefun-lanche-6/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/lanche1234/makefun-lanche-6/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

An entry for the make.fun bounty **First to pass: JSONL object filter in Node 22**.

`main.ts` filters a JSON Lines file, keeping only the lines whose whole text is one RFC 8259 JSON value with an object at the top level. Every kept line is written back with its original bytes and one LF after it. Nothing is re-serialized, reordered or re-escaped.

## How it runs

The grader starts the program with no arguments. It reads the only file in `/input` and writes the answer to `/output/<id>.out` for the input `/input/<id>.in`:

- `MAKEFUN_INPUT_DIR` overrides `/input` (useful for local runs).
- `MAKEFUN_OUTPUT_DIR` overrides `/output`.
- Standard output is not used, and the program exits with code 0.

The answer file is always written, even when no line passes: an empty input gives a 0-byte output file.

```sh
node main.ts
```

To try it locally, point the two variables at test directories:

```sh
MAKEFUN_INPUT_DIR=/path/to/in MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
```

On Windows PowerShell:

```powershell
$env:MAKEFUN_INPUT_DIR = "path\to\in"
$env:MAKEFUN_OUTPUT_DIR = "path\to\out"
node main.ts
```

`in` must hold the single input file `<id>.in`; `out` receives `<id>.out`.

## What is kept

A line is kept when the whole line parses as one JSON value and that value is a JSON object.

- Kept: `{}`, objects with repeated keys, empty keys or keys such as `__proto__`, objects with spaces or tabs before and after them, CRLF lines (the CR is part of the line and is written back), a last line without an LF, strings holding U+2028, U+2029 or U+0085, escaped lone surrogate halves, and numbers of any magnitude (`1e400`, `9007199254740993`).
- Dropped: arrays, strings, numbers, `true`, `false`, `null`, malformed JSON, empty lines and white-space-only lines.

A line ends only at LF (0x0A). A CR, U+2028 or U+2029 never ends a line. Leading and trailing white space belongs to the line and is preserved. The white space JSON recognizes is only space, tab, CR and LF; any other character beside the marks makes the line malformed.

## Implementation notes

- The file is read as bytes. Lines are split at the LF byte; for each line that passes, its original bytes plus one LF are collected, then the result is written as bytes. Output is byte-for-byte the passing input lines.
- Before parsing, a line must start (after JSON white space) with `{` and end with `}`; every other line cannot be an object and is dropped without a parse. Candidates are decoded as UTF-8 and passed to `JSON.parse`; the value is accepted only when `value !== null && typeof value === "object" && !Array.isArray(value)`.
- Node 22 built-ins only (`node:fs`, `node:path`). No network, no dependencies, deterministic.

## Files

- `main.ts` — the entry point
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim for the make.fun submission

## Local checks

The entry was checked locally with a throwaway script (not part of this repository): 25 cases passed. The four public examples from the kit matched their reference outputs byte for byte, alongside edge cases for empty files, CRLF line ends, U+2028/U+2029/U+0085, string escapes, number forms, key names, a 1,000-byte line, a 775-byte line with no trailing LF, 1,000,000-byte lines, a 60,000-member object, and nesting up to 1,000 levels (valid and broken lines).

On the two largest synthetic inputs, including Node's startup time on a local machine:

| Input | Lines | Time (two runs) |
| --- | --- | --- |
| 20,000,000 bytes | 100,000 | 0.17 s, 0.64 s |
| 10,738,609 bytes | 217 | 0.12 s, 0.58 s |

Both are far inside the 10-second cap.

## License

MIT — see [LICENSE](LICENSE).
