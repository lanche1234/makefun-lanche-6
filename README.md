# Whitespace Squeezer

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/lanche1234/makefun-lanche-6/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/lanche1234/makefun-lanche-6/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A Node 22 normalizer that squeezes the blanks of a text file as fast as the
runtime allows. Standard library only, no network, deterministic.

## What it does

- Every run of spaces (0x20) and tabs (0x09) inside a line becomes one space.
- Blanks at the start or end of a line are removed; a line of blanks becomes
  an empty line.
- LF (0x0A) is the only line separator. Newlines are kept exactly: none is
  added, none is dropped, and a last line without LF stays without LF.
- Every other byte is copied untouched. Vertical tab, form feed, U+00A0 and the
  other Unicode spaces, U+0085, U+2028, U+2029 and the byte-order mark are
  ordinary text, not blanks. The file is never decoded, so multi-byte UTF-8
  characters are preserved byte for byte.
- An empty input produces an empty output file (0 bytes) and exit code 0.

## How it runs

The grader starts `main.ts` with no arguments. The program reads the only file
in the input directory and writes the answer next to `<id>.out`:

- input: `$MAKEFUN_INPUT_DIR/<id>.in` (default `/input/<id>.in`)
- output: `$MAKEFUN_OUTPUT_DIR/<id>.out` (default `/output/<id>.out`)

Nothing is written to standard output or standard error.

```sh
node main.ts
```

`MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` exist so the same program can be
run locally; when they are unset the grader's `/input` and `/output` mounts are
used.

## Implementation

The file is read into one Buffer and normalized in place: the output is never
longer than the input, so the write position never passes the read position.
Two small pieces of state do the work: whether the current line has started
(leading blanks are skipped) and whether a run of blanks is waiting for the
next text byte (trailing blanks are dropped). Only the written prefix of the
buffer is saved. The entry is a CommonJS module (`require`), which starts a
little cheaper than the ESM loader. No regular expression is used, so a
200,000-character run of blanks costs the same linear time as any other input.

## License

MIT — see [LICENSE](LICENSE).
