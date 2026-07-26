# FoodOS — Project Progress & Tech Stack Status

> **Last Updated:** 2026-07-27
> **Repository:** github.com/Pranavms09/FoodOS (PRIVATE)
> **Branch:** main
> **Latest Commit:** `bd9b575`

---

## 🏢 What is FoodOS?

FoodOS is a **SaaS platform** that enables food vendors, cafés, restaurants, college canteens, food courts, tea stalls, and street food vendors to manage **QR-based ordering, payments, digital tokens, and customer pickup** using only a smartphone. It is designed as a production-grade startup that will scale to thousands of vendors.

---

## 📁 Monorepo Structure

```
FoodOS/
├── apps/
│   ├── mobile-app/          # Flutter (Customer + Vendor KDS)
│   └── admin-dashboard/     # Next.js 14 (Super Admin Panel)
├── backend/                 # Node.js + Express + TypeScript
├── database/
│   └── schema/
│       └── schema.prisma    # PostgreSQL via Prisma ORM
├── docs/                    # 15 architecture & design documents
├── designs/                 # UI/UX design assets (empty)
├── scripts/                 # Automation scripts (empty)
├── assets/                  # Shared assets (empty)
├── .github/
│   ├── workflows/           # 6 CI/CD pipelines
│   └── ISSUE_TEMPLATE/      # Bug report & feature request templates
├── docker-compose.yml       # PostgreSQL + Redis + Backend + Admin
├── Dockerfile               # Multi-stage backend Docker build
├── .dockerignore
├── .env.example
├── .gitleaks.toml
├── .lintstagedrc.json
├── CODEOWNERS
├── SECURITY.md
├── LICENSE (MIT)
└── README.md
```

---

## ✅ COMPLETED — Tech Stack & Infrastructure

### 1. Backend (Node.js + Express + TypeScript)

**Status: BOILERPLATE COMPLETE — NO BUSINESS LOGIC IMPLEMENTED**

| Component | Status | File(s) |
|---|---|---|
| Express server with HTTP | ✅ Done | `backend/src/main.ts` |
| App factory (createApp) | ✅ Done | `backend/src/app.ts` |
| Graceful shutdown (Prisma + Redis disconnect) | ✅ Done | `backend/src/main.ts` |
| unhandledRejection / uncaughtException handlers | ✅ Done | `backend/src/main.ts` |
| Environment config with Zod validation | ✅ Done | `backend/src/config/env.config.ts` |
| Production JWT secret guard | ✅ Done | `backend/src/config/env.config.ts` |
| Prisma ORM database client (singleton) | ✅ Done | `backend/src/config/database.config.ts` |
| Redis client (singleton, ioredis) | ✅ Done | `backend/src/config/redis.config.ts` |
| Pino structured logger | ✅ Done | `backend/src/config/logger.config.ts` |
| Cloudinary media upload config | ✅ Done | `backend/src/config/cloudinary.config.ts` |
| Firebase Admin SDK initialization | ✅ Done | `backend/src/config/firebase.config.ts` |
| Swagger/OpenAPI documentation | ✅ Done | `backend/src/config/swagger.config.ts` |
| Helmet security headers | ✅ Done | `backend/src/app.ts` |
| Environment-aware CORS | ✅ Done | `backend/src/app.ts` |
| X-Request-Id correlation middleware | ✅ Done | `backend/src/app.ts` |
| JSON body parsing (10mb limit) | ✅ Done | `backend/src/app.ts` |
| JWT authentication middleware | ✅ Done | `backend/src/core/middleware/auth.middleware.ts` |
| Firebase verifyIdToken middleware | ✅ Done | `backend/src/core/middleware/auth.middleware.ts` |
| Role-based access control (RBAC) guard | ✅ Done | `backend/src/core/middleware/auth.middleware.ts` |
| Tenant isolation guard | ✅ Done | `backend/src/core/middleware/auth.middleware.ts` |
| Zod validation (body, query, params) | ✅ Done | `backend/src/core/middleware/validate.middleware.ts` |
| AppError class hierarchy | ✅ Done | `backend/src/core/errors/app-error.ts` |
| Global error handler with requestId | ✅ Done | `backend/src/core/errors/error-handler.middleware.ts` |
| Response formatter interceptor | ✅ Done | `backend/src/core/interceptors/response-formatter.interceptor.ts` |
| BaseController (abstract) | ✅ Done | `backend/src/core/base/base.controller.ts` |
| BaseService (with Prisma + transaction helper) | ✅ Done | `backend/src/core/base/base.service.ts` |
| BaseRepository (CRUD + pagination + soft-delete + tenant scope) | ✅ Done | `backend/src/core/base/base.repository.ts` |
| Socket.IO WebSocket gateway (JWT auth + rooms) | ✅ Done | `backend/src/core/websockets/socket.gateway.ts` |
| Health check (liveness + readiness probe) | ✅ Done | `backend/src/routes/health.route.ts` |
| API route registration | ✅ Done | `backend/src/routes/index.ts` |

**Backend Dependencies Installed:**
- Runtime: express, @prisma/client, cors, helmet, jsonwebtoken, zod, pino, pino-http, ioredis, socket.io, firebase-admin, cloudinary, swagger-jsdoc, swagger-ui-express, dotenv
- Dev: typescript, ts-node, nodemon, jest, ts-jest, eslint, prettier, prisma

---

### 2. Database (PostgreSQL + Prisma ORM)

**Status: SCHEMA COMPLETE — NO MIGRATIONS DEPLOYED**

| Component | Status | Details |
|---|---|---|
| Prisma schema definition | ✅ Done | `database/schema/schema.prisma` (641 lines) |
| Prisma Client generation | ✅ Done | v5.22.0 |
| Multi-tenant architecture | ✅ Done | `tenantId` on all models with `@@index` |
| Soft delete strategy | ✅ Done | `deletedAt DateTime?` on applicable models |
| Timestamp strategy | ✅ Done | `createdAt` / `updatedAt` on all models |
| snake_case column mapping | ✅ Done | `@map()` on all fields |
| Composite indexes | ✅ Done | Strategic indexes on query-hot columns |
| Migration files | ❌ Not started | No `prisma migrate dev` run against a live DB |

**Schema Models (20 models):**

| Model | Purpose | Tenant-Scoped |
|---|---|---|
| Tenant | Multi-tenant root | — (is root) |
| User | Customer, vendor staff, admins | ✅ |
| Vendor | Food vendor/restaurant | ✅ |
| VendorOperatingHours | Business hours per day-of-week | — (via Vendor) |
| VendorStaff | User ↔ Vendor role mapping | — (via Vendor) |
| TaxConfig | Per-vendor tax rates (GST, etc.) | ✅ |
| Category | Menu categories per vendor | — (via Vendor) |
| MenuItem | Menu items with pricing & stock | — (via Vendor) |
| MenuItemOptionGroup | Customization groups (Size, Addons) | — (via MenuItem) |
| MenuItemOption | Individual options (Large, Extra Cheese) | — (via Group) |
| Cart | Persistent shopping cart per user/vendor | ✅ |
| CartItem | Items in cart with quantity & options | — (via Cart) |
| Order | Customer orders with orderNumber | ✅ |
| OrderItem | Line items in an order | — (via Order) |
| DigitalToken | KDS token tracking (#A-042) | ✅ |
| Payment | Payment gateway transactions | ✅ |
| PaymentRefund | Refund tracking | ✅ |
| VendorPayout | Settlement/payout to vendors | ✅ |
| Notification | Push notification log | ✅ |
| Review | Order-linked vendor reviews (1-5 stars) | ✅ |
| Coupon | Discount codes (% or flat) | ✅ |
| CouponRedemption | Per-user coupon usage tracking | ✅ |
| AuditLog | Admin activity log | ✅ |

**Enums (11):**
UserRole, TenantStatus, VendorStatus, OrderStatus, PaymentStatus, RefundStatus, PaymentMethod, NotificationType, CouponDiscountType, PayoutStatus, PayoutCycle

---

### 3. Flutter Mobile App

**Status: SCAFFOLD ONLY — NO UI OR LOGIC**

| Component | Status | Details |
|---|---|---|
| Flutter project initialized | ✅ Done | `apps/mobile-app/` |
| pubspec.yaml with dependencies | ✅ Done | flutter, http, shared_preferences, qr_flutter |
| main.dart entry point | ✅ Done | MaterialApp shell only |
| assets/ directory | ✅ Done | Empty placeholder |
| Clean architecture folders | ❌ Not started | No feature modules, no state management |
| Navigation / routing | ❌ Not started | |
| API client / dio setup | ❌ Not started | |
| Authentication flow | ❌ Not started | |
| Any screens / widgets | ❌ Not started | |

---

### 4. Admin Dashboard (Next.js 14)

**Status: SCAFFOLD ONLY — NO UI OR LOGIC**

| Component | Status | Details |
|---|---|---|
| Next.js 14 project initialized | ✅ Done | `apps/admin-dashboard/` |
| TypeScript configured | ✅ Done | tsconfig.json |
| Tailwind CSS configured | ✅ Done | tailwind.config.js, postcss.config.js |
| ESLint configured | ✅ Done | .eslintrc.json (next/core-web-vitals) |
| Default app page | ✅ Done | `src/app/page.tsx` (placeholder) |
| Admin auth / login | ❌ Not started | |
| Dashboard pages | ❌ Not started | |
| API integration | ❌ Not started | |
| Any components | ❌ Not started | |

---

### 5. DevOps & CI/CD

**Status: ALL 6 PIPELINES GREEN ✅**

| Pipeline | Status | What It Does |
|---|---|---|
| Backend CI | ✅ Passing | npm install → Prisma generate → ESLint → tsc build → Jest |
| Admin Dashboard CI | ✅ Passing | npm install → next lint → next build |
| Flutter Mobile CI | ✅ Passing | flutter pub get → flutter analyze → flutter test |
| Security & Dependency Scan | ✅ Passing | Gitleaks secret scanning |
| CodeQL Static Analysis | ✅ Passing | GitHub CodeQL JS/TS security analysis |
| Continuous Deployment | ✅ Passing | Placeholder (waiting for infra credentials) |

| Infrastructure | Status | Details |
|---|---|---|
| docker-compose.yml | ✅ Done | PostgreSQL 15 + Redis 7 + Backend + Admin (profile: full) |
| Dockerfile (multi-stage) | ✅ Done | Non-root user, HEALTHCHECK, Prisma in build stage |
| .dockerignore | ✅ Done | Excludes node_modules, .git, mobile app |
| Root npm workspaces | ✅ Done | `backend`, `apps/admin-dashboard` |
| Husky pre-commit hooks | ✅ Done | .husky/ configured |
| lint-staged | ✅ Done | .lintstagedrc.json |
| ESLint + Prettier | ✅ Done | Backend fully formatted and passing |
| Jest testing framework | ✅ Done | Configured, no test files written yet |

---

### 6. Documentation

**Status: 15 DESIGN DOCUMENTS WRITTEN**

| Document | Path |
|---|---|
| README.md (professional) | `README.md` |
| System Architecture | `docs/system-architecture.md` |
| Backend Architecture | `docs/architecture.md` |
| Database Design (ER Diagram) | `docs/database.md` |
| REST API Specification | `docs/api-spec.md` |
| Authentication Design | `docs/authentication.md` |
| Business Rules | `docs/business-rules.md` |
| Security Policy | `docs/security.md` + `SECURITY.md` |
| Engineering Standards | `docs/engineering-standards.md` |
| Testing Strategy | `docs/testing.md` |
| Deployment Guide | `docs/deployment.md` |
| Contributing Guide | `docs/contributing.md` |
| Vision & Product | `docs/vision.md` |
| Roadmap | `docs/roadmap.md` |
| Technical Decisions | `docs/decisions.md` |
| GitHub Labels | `docs/github-labels.md` |
| ADR (Architecture Decision Records) | `docs/adr/` |

---

## ❌ NOT STARTED — What Needs To Be Built

### Backend — Business Logic Modules (Priority Order)

| Module | What Needs Building |
|---|---|
| **Authentication** | Register/login (phone OTP via Firebase), JWT token pair issuance, refresh token rotation, logout, password reset |
| **Users** | CRUD for user profiles, avatar upload, phone verification |
| **Vendors** | CRUD for vendor profiles, operating hours, QR code generation, status management, onboarding flow |
| **Menu** | CRUD for categories, menu items, option groups, item availability toggle, image upload to Cloudinary |
| **Cart** | Add/update/remove items, options handling, cart expiry cleanup, multi-vendor cart blocking |
| **Orders** | Order placement (cart → order), sequential orderNumber generation, status transitions, order history |
| **Payments** | Razorpay/Cashfree integration, webhook handling, payment verification, refund processing |
| **Digital Tokens** | Token generation on order confirmation, KDS display feed, token calling, fulfillment |
| **Notifications** | FCM push notifications, in-app notification feed, mark-as-read |
| **Reviews** | Submit review (post-order), vendor rating aggregation |
| **Coupons** | CRUD for coupons, validation engine, per-user redemption tracking |
| **Analytics** | Vendor dashboard stats, revenue reports, order trends, admin platform analytics |
| **Admin** | Tenant management, vendor approval, platform-wide analytics, user management |
| **Vendor Payouts** | Payout calculation engine, settlement reports, bank transfer integration |

### Frontend — Flutter Mobile App

| Module | What Needs Building |
|---|---|
| **Architecture** | Clean architecture (data/domain/presentation), Riverpod or BLoC state management, DI setup |
| **Auth** | Phone OTP login, Firebase Auth, token storage, auto-refresh |
| **Customer Flow** | QR scan → vendor menu → cart → checkout → payment → digital token → pickup |
| **Vendor KDS** | Live order feed (WebSocket), token calling, order status management |
| **Profile** | Customer profile, order history, saved vendors |
| **Notifications** | FCM integration, notification feed |

### Frontend — Admin Dashboard (Next.js)

| Module | What Needs Building |
|---|---|
| **Auth** | Admin login with JWT |
| **Dashboard** | Platform overview, revenue charts, active vendors |
| **Vendor Management** | Vendor list, approval workflow, suspension |
| **User Management** | User list, role management |
| **Analytics** | Revenue, orders, growth metrics |
| **Settings** | Platform configuration, tax settings |

### Infrastructure — Remaining

| Item | What Needs Building |
|---|---|
| **Rate Limiting** | Express rate-limit middleware on auth & payment endpoints |
| **Database Migrations** | Run `prisma migrate dev` against a real PostgreSQL instance |
| **Seed Data** | Prisma seed script for development data |
| **Unit Tests** | Jest tests for services, repositories, middleware |
| **Integration Tests** | API endpoint tests with Supertest |
| **Deployment** | Cloud provider setup (AWS/GCP/DO), Kubernetes/Docker Swarm config |
| **Monitoring** | APM (Datadog/New Relic), error tracking (Sentry), uptime monitoring |
| **CDN & Media** | Cloudinary pipeline for menu item images |
| **Payment Gateway** | Razorpay/Cashfree account setup and webhook configuration |
| **FCM Setup** | Firebase Cloud Messaging configuration for push notifications |

---

## 🏗 Architecture Decisions Made

1. **Multi-tenant SaaS** — Row-level isolation via `tenantId` on all models
2. **Clean Architecture** — Controller → Service → Repository pattern
3. **JWT + Firebase Auth** — Dual auth strategy (JWT for API, Firebase for phone OTP)
4. **Role-Based Access** — CUSTOMER, VENDOR_OPERATOR, VENDOR_MANAGER, TENANT_ADMIN, SUPER_ADMIN
5. **Soft Deletes** — `deletedAt` field, not hard deletes
6. **Vendor-Scoped Order Numbers** — Human-readable `orderNumber` unique per vendor
7. **WebSocket Authentication** — JWT verified before Socket.IO connection
8. **Request Correlation** — `X-Request-Id` header through all logs and error responses
9. **Monorepo with npm workspaces** — Shared tooling across backend and admin dashboard

---

## 🔧 Environment Variables Required

See `.env.example` for the full list. Key variables:
- `DATABASE_URL` — PostgreSQL connection string
- `REDIS_HOST` / `REDIS_PORT` — Redis for caching and pub/sub
- `JWT_SECRET` / `REFRESH_TOKEN_SECRET` — Auth token signing
- `CORS_ORIGINS` — Allowed origins in production
- `CLOUDINARY_*` — Media upload credentials
- `FIREBASE_SERVICE_ACCOUNT` — Firebase Admin SDK
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` — Payment gateway

---

## 📊 Quick Stats

| Metric | Value |
|---|---|
| Total commits | 10 |
| Backend source files | 17 TypeScript files |
| Prisma schema models | 20+ models, 11 enums |
| CI/CD pipelines | 6 (all green) |
| Documentation files | 15+ design docs |
| Lines of schema | 641 |
| npm packages (backend) | 28 (14 runtime + 14 dev) |
| Flutter packages | 4 (http, shared_preferences, qr_flutter, cupertino_icons) |
