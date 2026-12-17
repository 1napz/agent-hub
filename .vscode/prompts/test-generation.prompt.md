---
name: test-generation
description: Design focused tests using the repository's existing test framework.
---

# Test Generation

1. Inspect package scripts, test configuration, fixtures, and existing conventions first.
2. Use the framework already configured; do not add dependencies without justification.
3. Cover expected behavior, invalid input, boundary conditions, failure paths, and regression cases.
4. Keep tests deterministic and isolate external services.
5. Mock only genuine system boundaries.
6. Include authorization and tenant-isolation cases where relevant.
7. Do not weaken assertions to make tests pass.
8. Distinguish generated tests from executed tests and provide exact commands.

Return test files, rationale, and a validation checklist.
