"""One-line make.fun entry: a guilty alarm clock's excuse for not waking you."""

import os
from pathlib import Path

TEXT = (
    "One job, one button — I snoozed myself nine times — sorry, but you were "
    "narrating a heist in your sleep, and I had to know if you got away with it."
)

assert 1 <= len(TEXT) <= 159, f"entry must be 1..159 characters, got {len(TEXT)}"
assert "\n" not in TEXT and "\r" not in TEXT, "entry must stay on one line"


def main() -> None:
    out_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    out_dir.mkdir(parents=True, exist_ok=True)
    # newline="\n" keeps the file LF-only on Windows; open() works on Python 3.8.
    with open(out_dir / "entry.txt", "w", encoding="utf-8", newline="\n") as f:
        f.write(TEXT + "\n")
    print(TEXT)


if __name__ == "__main__":
    main()
