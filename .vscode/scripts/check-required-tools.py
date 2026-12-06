#!/usr/bin/env python3
"""Report local developer tools without installing or modifying anything."""

from __future__ import annotations

import shutil
import sys

TOOLS = {
    "git": ("git", True),
    "node": ("node", True),
    "pnpm": ("pnpm", True),
    "python": ("python", True),
    "docker": ("docker", False),
}


def main() -> int:
    missing: list[str] = []
    for label, (executable, required) in TOOLS.items():
        path = shutil.which(executable)
        print(f"FOUND: {label} -> {path}" if path else f"MISSING: {label}")
        if required and path is None:
            missing.append(label)

    if missing:
        print("Required tools missing: " + ", ".join(missing), file=sys.stderr)
        return 1

    print("Required executable presence check passed.")
    print("Version compatibility and project-specific configuration are not checked.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
