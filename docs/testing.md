# FoodOS - Testing Strategy & Quality Assurance

## Overview
Quality assurance in FoodOS follows a multi-layered testing pyramid spanning unit, integration, end-to-end (E2E), and load testing.

## Testing Pyramid

```
           / \
          /   \     E2E / Mobile UI Tests (Flutter Driver / Cypress)
         /     \
        /-------\   Integration Tests (Supertest / API & DB integration)
       /         \
      /-----------\ Unit Tests (Jest / Vitest / Flutter Test)
```

## Testing Suites by Component

### 1. Backend Service ([`backend`](../backend))
- **Unit Tests:** Business logic, token generation algorithms, price calculations.
  ```bash
  cd backend && npm test
  ```
- **Integration Tests:** Prisma query execution against test PostgreSQL instance.
  ```bash
  cd backend && npm run test:e2e
  ```

### 2. Mobile Client ([`apps/mobile-app`](../apps/mobile-app))
- **Widget & Unit Tests:** BLOC state management, UI rendering, offline cache fallback.
  ```bash
  cd apps/mobile-app && flutter test
  ```

### 3. Admin Dashboard ([`apps/admin-dashboard`](../apps/admin-dashboard))
- **Component & E2E Tests:** Next.js page rendering, dashboard chart visualization.
  ```bash
  cd apps/admin-dashboard && npm test
  ```

## Continuous Integration (CI) Checks
Automated test workflows run on every pull request via GitHub Actions:
- [`.github/workflows/backend-ci.yml`](../.github/workflows/backend-ci.yml)
- [`.github/workflows/flutter-ci.yml`](../.github/workflows/flutter-ci.yml)
- [`.github/workflows/admin-ci.yml`](../.github/workflows/admin-ci.yml)

## Engineering Notes & TODOs
- [ ] Maintain minimum 85% code coverage requirement on backend core services.
- [ ] Configure k6 performance scripts for 5,000 concurrent order submission tests.
- [ ] Integrate Percy / Playwright visual regression tests for admin dashboard.
