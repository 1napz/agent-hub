#!/usr/bin/env python3
"""Validate JSON workspace files and project-owned profile manifests."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[2]
VSCODE = ROOT / ".vscode"
JSON_FILES = [
    VSCODE / "extensions.json",
    VSCODE / "settings.json",
    VSCODE / "tasks.json",
    VSCODE / "launch.json",
    VSCODE / "snippets.code-snippets",
    VSCODE / "schemas" / "workspace-config.schema.json",
]
PROFILE_DIR = VSCODE / "profiles"
REQUIRED = {"name", "description", "extensions", "recommendedTasks", "focus", "verification"}
EXTENSION_PATTERN = re.compile(r"^[A-Za-z0-9-]+\.[A-Za-z0-9-]+$")


def read_json(path: Path) -> Any:
    with path.open(encoding="utf-8") as handle:
        return json.load(handle)


def validate_profile(path: Path) -> list[str]:
    errors: list[str] = []
    try:
        data = read_json(path)
    except (OSError, json.JSONDecodeError) as exc:
        return [f"{path.relative_to(ROOT)}: {exc}"]

    if not isinstance(data, dict):
        return [f"{path.relative_to(ROOT)}: expected a JSON object"]

    missing = REQUIRED - data.keys()
    if missing:
        errors.append(f"{path.relative_to(ROOT)}: missing keys: {', '.join(sorted(missing))}")

    for key in ("extensions", "recommendedTasks", "focus"):
        value = data.get(key, [])
        if not isinstance(value, list) or not all(isinstance(item, str) and item for item in value):
            errors.append(f"{path.relative_to(ROOT)}: '{key}' must be an array of non-empty strings")

    for extension in data.get("extensions", []):
        if isinstance(extension, str) and not EXTENSION_PATTERN.fullmatch(extension):
            errors.append(f"{path.relative_to(ROOT)}: invalid extension identifier '{extension}'")
    return errors


def main() -> int:
    errors: list[str] = []

    for path in JSON_FILES:
        if not path.is_file():
            errors.append(f"MISSING: {path.relative_to(ROOT)}")
            continue
        try:
            read_json(path)
            print(f"VALID: {path.relative_to(ROOT)}")
        except (OSError, json.JSONDecodeError) as exc:
            errors.append(f"INVALID: {path.relative_to(ROOT)}: {exc}")

    profiles = sorted(PROFILE_DIR.glob("*.code-profile"))
    if not profiles:
        errors.append("MISSING: no *.code-profile manifests found")
    for path in profiles:
        profile_errors = validate_profile(path)
        if profile_errors:
            errors.extend(profile_errors)
        else:
            print(f"VALID: {path.relative_to(ROOT)}")

    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        return 1

    print("Workspace JSON syntax and profile manifest checks passed.")
    print("This does not verify extension availability or task/debugger runtime behavior.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
