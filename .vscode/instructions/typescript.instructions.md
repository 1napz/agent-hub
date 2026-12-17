---
name: TypeScript engineering
description: Repository guidance for TypeScript and TSX files.
applyTo: "**/*.{ts,tsx}"
---

# TypeScript Instructions

- Follow the repository's existing framework and module boundaries.
- Prefer explicit types; do not introduce `any` to bypass type errors.
- Validate external data at trust boundaries using existing schema libraries where available.
- Handle rejected promises and cancellation deliberately.
- Avoid logging credentials, tokens, personal data, or sensitive payloads.
- Preserve public contracts unless a breaking change is approved.
- Add or update tests for behavior changes.
- Do not add dependencies without documenting the need and impact.
