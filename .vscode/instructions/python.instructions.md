---
name: Python engineering
description: Repository guidance for Python files.
applyTo: "**/*.py"
---

# Python Instructions

- Follow the configured Python version, formatter, linter, and test framework.
- Add type hints to public functions and service boundaries.
- Validate external input and configuration explicitly.
- Use structured exceptions and safe, useful logging.
- Do not log secrets or sensitive request bodies.
- Keep API transport, domain logic, and persistence concerns separated.
- Add deterministic pytest coverage for behavior changes.
- Do not assume a module path or dependency exists without inspecting project configuration.
