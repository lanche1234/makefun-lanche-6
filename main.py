"""Write the one-line entry to /output/entry.txt.

The delay was not the email; it was choosing a two-word reply.
"""

import os
from pathlib import Path

TEXT = "I'm late because I spent 20 minutes deciding whether 'sounds good' was too aggressive."

# Gate: entry.txt must be 1-140 characters; keep one character of headroom.
assert len(TEXT) <= 139, len(TEXT)


def main() -> None:
    out_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    out_dir.mkdir(parents=True, exist_ok=True)
    path = out_dir / "entry.txt"
    with path.open("w", encoding="utf-8", newline="\n") as handle:
        handle.write(TEXT + "\n")
    print(TEXT)


if __name__ == "__main__":
    main()
