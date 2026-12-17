---
name: code-review
description: Review selected code or the current diff for correctness, maintainability, and compatibility.
---

# Code Review

Review only supplied code and repository evidence.

1. Identify correctness defects, regressions, race conditions, and edge cases.
2. Check type safety, error handling, resource lifecycle, and API compatibility.
3. Trace callers and dependencies before proposing interface changes.
4. Prioritize findings as Critical, High, Medium, or Low.
5. For each finding, provide file/line evidence, impact, and a minimal remediation.
6. Separate confirmed defects from hypotheses.
7. Do not claim tests or commands were executed unless execution evidence exists.
8. Preserve existing architecture and avoid unrelated refactoring.

Return a summary, prioritized findings, suggested patch plan, and remaining validation.
