---
name: Secure development
description: Security requirements for code, configuration, and automation.
applyTo: "**/*"
---

# Security Instructions

- Treat user input, external API responses, files, and agent output as untrusted.
- Never commit secrets or copy secret values into logs, prompts, tests, or documentation.
- Use least privilege and explicit authorization checks.
- Validate data at trust boundaries and encode output for its context.
- Avoid unsafe dynamic evaluation and shell construction from untrusted input.
- Apply timeouts, size limits, and cancellation to external operations.
- Keep dependencies and GitHub Actions reviewed and pinned according to repository policy.
- Record security-relevant events without recording sensitive values.
- Escalate suspected credential exposure for immediate revocation and private incident handling.
