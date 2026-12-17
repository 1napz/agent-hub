---
name: API engineering
description: Guidance for HTTP APIs and service contracts.
applyTo: "**/*.{ts,tsx,js,py}"
---

# API Instructions

- Preserve established route, authentication, and response conventions.
- Validate request parameters, headers, bodies, and content types.
- Enforce authentication and authorization on the server side.
- Apply tenant/resource ownership checks where multi-tenancy exists.
- Return stable error shapes without internal stack traces or secrets.
- Set appropriate timeouts, payload limits, and rate limits at the correct layer.
- Document request/response schemas and compatibility implications.
- Add tests for success, validation failure, authorization failure, and dependency failure.
