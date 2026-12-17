# Agent Hub — VS Code Workspace

Shared editor defaults, recommended extensions, local tasks, debugger templates, AI prompts, coding instructions, project profile manifests, and validation scripts.

## Directory map

| Path | Responsibility |
|---|---|
| `extensions.json` | Recommended editor extensions |
| `settings.json` | Shared workspace defaults and AI file locations |
| `tasks.json` | Local lint, test, build, and validation tasks |
| `launch.json` | Frontend, backend, and Docker debugger templates |
| `snippets.code-snippets` | Reusable TypeScript and Python snippets |
| `profiles/` | Frontend/backend/fullstack project profile manifests |
| `prompts/` | Reusable AI prompt files |
| `instructions/` | File-scoped coding instructions |
| `schemas/` | JSON Schema for profile manifests |
| `scripts/` | Read-only local validation scripts |

## Requirements

- Node.js and pnpm versions must satisfy the root `package.json`.
- Python 3 must be available for workspace validation scripts.
- Open the repository root in VS Code.
- Install recommended extensions as needed.

## Common tasks

Run these from **Terminal → Run Task**:

- Node: Lint
- Node: Typecheck
- Node: Unit Tests
- Node: E2E Tests
- Node: Build
- Python: Pytest (if configured)
- Workspace: Validate
- Workspace: Check Tools

Node task names map to scripts currently declared in the root package.json. The Python pytest task is conditional on a configured Python test project.

## AI prompts and instructions

The workspace settings register `.vscode/prompts/` and `.vscode/instructions/` as Chat prompt and instruction locations for VS Code versions that support these settings. Behavior depends on the installed VS Code and AI extension versions.

## Profile manifests

The `.code-profile` files are project-owned JSON manifests describing recommended extensions, tasks, and focus areas. They are **not native VS Code exported profile files** and cannot be imported as native profiles without conversion.

## Debugger configuration

- The frontend debugger expects a Vite development server at `http://localhost:5173`; start it separately using `pnpm run dev`.
- The FastAPI debugger uses `app.main:app` as a placeholder ASGI import path. Verify the actual module path and installed Python debugger before use.
- Docker debugging depends on the installed container extension and the root Dockerfile.

## Validation

Run:

```bash
python .vscode/scripts/validate-workspace.py
python .vscode/scripts/check-required-tools.py
```

These scripts inspect local configuration and executable presence. They do not install software, run the application, or certify runtime correctness.

## Security

- Never store credentials, tokens, private keys, or production environment files here.
- Do not place secrets in prompts, snippets, launch arguments, or task command strings.
- Treat generated code and AI output as untrusted until reviewed and tested.
- Keep machine-specific overrides in user settings rather than shared workspace files.
