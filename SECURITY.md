# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| `main`  | :white_check_mark: |
| `v1.x`  | :white_check_mark: |
| `v0.x`  | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability within this project, **please do NOT open a public GitHub issue**.

Instead, send an email to:
**security@yourdomain.com**

Please include:
- Project name & version
- Detailed description of the vulnerability
- Steps to reproduce
- Potential impact
- Any suggested mitigation or proof‑of‑concept (redacted where necessary)

You can expect an initial response within **48 hours**. We will work with you to investigate, validate, and deploy a fix responsibly before public disclosure.

## Security Best Practices for Contributors

- Never commit secrets, API keys, tokens, private keys, or credentials
- Always use local pre‑commit hooks (Gitleaks) before committing
- Keep dependencies updated (Dependabot is enabled for this repository)
- Run code scans regularly
- Validate all external inputs
- Follow the principle of least privilege

## Known Security Controls

- ✅ Pre‑commit Gitleaks scanning
- ✅ Dependabot automated dependency monitoring
- ✅ Secret scanning (GitHub)
- ✅ Code scanning
