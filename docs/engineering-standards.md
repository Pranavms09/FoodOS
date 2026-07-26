# FoodOS - Engineering Standards & Guidelines

## Overview
This document defines mandatory coding, commit, branching, testing, and operational standards across all FoodOS components.

## 1. Commit Convention
FoodOS follows the **Conventional Commits** specification:
```
<type>(<scope>): <short description>
```
- **Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`, `perf`.
- **Scopes:** `mobile`, `admin`, `backend`, `database`, `infra`, `security`.
- **Examples:**
  - `feat(backend): add websocket token status publisher`
  - `fix(mobile): resolve thermal Bluetooth printer disconnect on Android`
  - `docs(adr): add ADR 0004 for websocket real-time architecture`

## 2. Branch Strategy
- `main`: Production-ready branch. Deploys to production cluster.
- `develop`: Integration branch for active release staging.
- `feat/<name>`: Feature development branches.
- `fix/<name>`: Bug fix branches.
- `hotfix/<name>`: Emergency production hotfixes branching directly off `main`.

## 3. Naming Conventions
- **Files & Folders:** `kebab-case` (e.g., `token-generator.ts`, `mobile-app/`).
- **Classes & Types:** `PascalCase` (e.g., `OrderLifecycleManager`, `VendorProfile`).
- **Variables & Functions:** `camelCase` (e.g., `generateTokenNumber()`, `activeVendorId`).
- **Database Tables & Columns:** `snake_case` (e.g., `menu_items`, `payment_status`).
- **Constants:** `UPPER_SNAKE_CASE` (e.g., `MAX_TOKEN_RETRY_COUNT`).

## 4. API Naming Conventions
- REST endpoints use plural nouns and standard HTTP verbs:
  - `GET /api/v1/orders`
  - `POST /api/v1/orders`
  - `PATCH /api/v1/orders/:id/status`
- WebSocket events use domain action format: `order:created`, `token:updated`.

## 5. Logging & Error Handling
- Use structured JSON logging (`pino` / `winston`) with correlation IDs (`trace_id`).
- Never swallow exceptions without logging trace details.
- Always expose user-friendly error codes in API responses while logging full tracebacks internally.

## 6. Code Style & Quality Assurance
- TypeScript: Enforce strict mode (`"strict": true`). No `any` types allowed.
- Flutter / Dart: Enforce `flutter analyze` with zero warning tolerance.
- Formatting: Automated linting via ESLint, Prettier, and `dart format`.

## Engineering Notes & TODOs
- [ ] Configure husky pre-commit hooks enforcing commit linting.
- [ ] Implement automated SonarQube code quality gates in CI pipeline.
