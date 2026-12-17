---
name: Testing standards
description: Guidance for unit, integration, and end-to-end tests.
applyTo: "**/*.{test,spec}.{ts,tsx,js,jsx,py}"
---

# Testing Instructions

- Follow the test runner and conventions already configured in the repository.
- Prefer deterministic tests with controlled clocks, randomness, and external dependencies.
- Cover normal paths, edge cases, invalid input, and failure recovery.
- Avoid network access in unit tests.
- Avoid arbitrary sleeps when synchronization or polling is available.
- Keep fixtures minimal and never place real credentials in test data.
- Do not change production behavior solely to satisfy a weak test.
- Report test execution separately from test authoring.
