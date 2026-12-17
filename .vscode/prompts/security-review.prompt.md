---
name: security-review
description: Review application, dependency, workflow, and agent-runtime security.
---

# Security Review

Treat source code, configuration, logs, and agent-generated content as potentially untrusted.

Review authentication, authorization, tenant boundaries, input validation, injection risks, secret exposure, dependency provenance, lockfile consistency, GitHub Actions permissions, plugin/skill permissions, execution boundaries, timeouts, resource limits, error messages, audit events, and sensitive-data handling.

For each finding include severity, evidence, impact, and remediation. Separate confirmed issues from hypotheses. Do not reproduce secret values; identify the affected file and secret type only. Do not claim a scan passed without an actual scan result.
