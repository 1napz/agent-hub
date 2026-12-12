VS Code Workspace Configuration

Purpose

This directory provides shared editor settings, recommended extensions, development tasks, and debugging configurations for Agent Hub.

Usage

1. Open the repository root in VS Code.
2. Install recommended extensions.
3. Review workspace settings.
4. Run supported tasks from the VS Code Task Runner.
5. Use launch configurations only after verifying their entry points.

Compatibility

- Workspace settings are shared project defaults.
- Personal preferences belong in VS Code User Settings.
- Do not store credentials, tokens, or private environment variables here.
- Do not assume task commands exist without checking package scripts.
- Update debug entry points to match the actual application structure.

Security

Never commit secrets or local machine-specific credentials.

Maintenance

Keep this configuration aligned with the repository's actual package manager, scripts, language versions, and application entry points.
