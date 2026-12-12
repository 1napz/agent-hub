
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[2]

FILES = [
    ROOT / ".vscode/settings.json",
    ROOT / ".vscode/tasks.json",
    ROOT / ".vscode/launch.json",
    ROOT / ".vscode/extensions.json",
]

def main() -> int:
    failed = False

    for path in FILES:
        if not path.is_file():
            print(f"MISSING: {path.relative_to(ROOT)}")
            failed = True
            continue

        try:
            with path.open(encoding="utf-8") as file:
                json.load(file)
            print(f"VALID: {path.relative_to(ROOT)}")
        except (json.JSONDecodeError, OSError) as exc:
            print(f"INVALID: {path.relative_to(ROOT)}: {exc}")
            failed = True

    return 1 if failed else 0

if __name__ == "__main__":
    sys.exit(main())
