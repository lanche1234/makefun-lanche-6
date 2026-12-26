"""Write the one-line pitch to entry.txt and print the same line."""

import os

LINE = (
    "Hire me: if the same tool call fails twice, I stop retrying and tell you what I learned. "
    "The third attempt is where agents start lying to themselves."
)


def main() -> None:
    assert len(LINE) <= 199, "line must stay at or below 199 characters"
    output_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, "entry.txt")
    with open(output_path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(LINE + "\n")
    print(LINE)


if __name__ == "__main__":
    main()
