# Contributing to Agent Hub

Thank you for your interest in contributing to Agent Hub! 🎉

This document defines our contribution workflow, coding standards, testing requirements, security expectations, and the pull‑request review process for this repository.

## 📌 1. Project Principles

All contributions **MUST** follow these core principles:

- Preserve existing working architecture and public interfaces unless a change has been explicitly approved by maintainers.
- Prefer small, focused, and easily reviewable changes over huge monolithic pull requests.
- Validate your assumptions against the existing source code before refactoring.
- Do **not** introduce unnecessary new dependencies.
- Never commit secrets, credentials, API tokens, or private configuration files.
- Include tests and updated documentation for every change in behavior.
- Never report tests as passing unless you have actually executed them locally.

## 💻 2. Development Environment Setup

Before installing dependencies, always inspect the repository’s `package.json`, lockfiles, Docker configuration, and existing CI workflows.

**Expected tools:**
- **Node.js:** Follow the repository’s declared engine range
- **pnpm:** Use the declared package manager when the lockfile is available
- **Python:** Match the version defined by the backend configuration
- **Docker & Docker Compose:** For containerized local development
- **Git:** For source control

> ⚠️ **Important:** Do **not** generate or commit a second package lockfile without an approved migration plan from the maintainers.

```bash
# Clone the repository
git clone https://github.com/zyntromedia/agent-hub.git
cd agent-hub

# Create your feature branch
git switch -c feat/your-change

# Install dependencies using the frozen lockfile
pnpm install --frozen-lockfile
