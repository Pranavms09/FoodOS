# FoodOS - Developer Contribution & Onboarding Guide

## Welcome to FoodOS
Thank you for contributing to FoodOS! This guide outlines the development workflow, code standards, and submission guidelines for all engineers.

## Initial Environment Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/Pranavms09/FoodOS.git
   cd FoodOS
   ```
2. Run environment setup script:
   ```bash
   ./scripts/setup.sh
   ```
3. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```
4. Start local development cluster:
   ```bash
   ./scripts/dev.sh
   ```

## Development & Branching Workflow
- All feature work must be performed on branch named: `<type>/<short-description>` (e.g., `feat/qr-generator`, `fix/token-counter`).
- Maintain Conventional Commits format (e.g., `feat(backend): add websocket token status publisher`).
- Refer to [`docs/engineering-standards.md`](./engineering-standards.md) for full branch and commit policies.

## Submitting Pull Requests
1. Ensure all local tests pass:
   ```bash
   ./scripts/build.sh
   ```
2. Submit Pull Request targeting `develop` branch using the template in [`.github/PULL_REQUEST_TEMPLATE.md`](../.github/PULL_REQUEST_TEMPLATE.md).
3. Obtain PR approval from designated code owners ([`CODEOWNERS`](../CODEOWNERS)).

## Engineering Notes & TODOs
- [ ] Setup Docker Compose dev environment for one-command onboarding.
- [ ] Create automated developer pre-commit hook setup script.
