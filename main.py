import os
from pathlib import Path

TEXT = (
    "3-minute cheesecake bowl: stir 1 cup cottage cheese with 1/2 cup Greek yogurt, "
    "1 tbsp honey, lemon zest, pinch salt; top with strawberries and crushed "
    "graham cracker. 35g protein."
)

assert len(TEXT) <= 179


def main() -> None:
    output_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    output_dir.mkdir(parents=True, exist_ok=True)
    (output_dir / "entry.txt").write_bytes((TEXT + "\n").encode("utf-8"))
    print(TEXT)


if __name__ == "__main__":
    main()
