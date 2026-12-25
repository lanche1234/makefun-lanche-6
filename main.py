"""Entry program: the 3 PM refill text an empty desk mug sends its owner."""

import os
from pathlib import Path

TEXT = "3 PM. Empty since 11:12. I've been offered a job as a pen cup and I'm this close to taking it. One refill, please, and I'll stay."

assert len(TEXT) <= 158, len(TEXT)


def main() -> None:
    out_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    out_dir.mkdir(parents=True, exist_ok=True)
    with (out_dir / "entry.txt").open("w", encoding="utf-8", newline="\n") as fh:
        fh.write(TEXT + "\n")
    print(TEXT)


if __name__ == "__main__":
    main()
