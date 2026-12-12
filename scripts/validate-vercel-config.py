
import json
import sys
from pathlib import Path

CONFIG = Path("vercel.json")
INDEX = Path("index.html")
DIST = Path("dist")

def validate():
    errors = []

    if not CONFIG.exists():
        errors.append("Missing vercel.json")
    else:
        try:
            config = json.loads(CONFIG.read_text())
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid JSON: {exc}")
            config = {}

        if not isinstance(config, dict):
            errors.append("Vercel config must be a JSON object")
        else:
            rewrites = config.get("rewrites", [])
            if not isinstance(rewrites, list):
                errors.append("rewrites must be an array")

    if not INDEX.exists():
        errors.append(
            "index.html not found at repository root. "
            "Verify the Vite root configuration."
        )

    if errors:
        print("VALIDATION: FAIL")
        for error in errors:
            print(f"- {error}")
        return 1

    print("VALIDATION: PASS")
    return 0

if __name__ == "__main__":
    sys.exit(validate())
