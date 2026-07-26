# FoodOS Backend Modular Architecture & Folder Structure Specification

## Executive Architectural Summary
The FoodOS backend is engineered as a **Modular Monolith** using Clean Architecture principles. It enforces strict separation of concerns through domain-driven module boundaries. Each domain module encapsulates its own controllers, services, repositories, DTOs, and event listeners while sharing common core infrastructure (database, cache, logger, messaging).

---

## 1. Complete Backend Directory Structure

```
backend/
├── src/
│   ├── config/                        # Global Application Configuration
│   │   ├── env.config.ts              # Environment Variables & Validation (Zod)
│   │   ├── database.config.ts         # Prisma Client Connection Pool Config
│   │   ├── redis.config.ts            # Redis Client & Cluster Setup
│   │   ├── firebase.config.ts         # Firebase Admin SDK Configuration
│   │   └── logger.config.ts           # Structured Pino/Winston Logger Setup
│   │
│   ├── core/                          # Cross-Cutting Core Infrastructure
│   │   ├── constants/                 # Error Codes, HTTP Constants, System Flags
│   │   ├── errors/                    # Domain Exception Hierarchy (AppError, NotFoundError)
│   │   ├── events/                    # Event Emitter / Event Bus Abstraction
│   │   ├── guards/                    # Authentication & RBAC Guards
│   │   ├── interceptors/             # Response Envelope & Logging Interceptors
│   │   ├── middleware/                # Rate Limiting, Correlation ID, Request Sanitizer
│   │   └── utils/                     # Crypto, Token Generator, Date Formatter
│   │
│   ├── modules/                       # Domain Modules (12 Core Modules)
│   │   ├── auth/                      # 1. Authentication Module
│   │   │   ├── controllers/           # Auth HTTP Handlers
│   │   │   ├── dtos/                  # Auth Request/Response Schemas
│   │   │   ├── guards/                # JwtAuthGuard, RolesGuard
│   │   │   ├── services/              # AuthService, TokenService, FirebaseVerifier
│   │   │   └── auth.module.ts
│   │   │
│   │   ├── users/                     # 2. Users Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── repositories/
│   │   │   ├── services/              # UserService, CustomerProfileService
│   │   │   └── users.module.ts
│   │   │
│   │   ├── vendors/                   # 3. Vendors Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── repositories/
│   │   │   ├── services/              # VendorService, OperatingHoursService, QRService
│   │   │   └── vendors.module.ts
│   │   │
│   │   ├── menu/                      # 4. Menu Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── repositories/
│   │   │   ├── services/              # MenuCategoryService, MenuItemService, VariantService
│   │   │   └── menu.module.ts
│   │   │
│   │   ├── cart/                      # 5. Cart Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── services/              # RedisCartService, CartValidationService
│   │   │   └── cart.module.ts
│   │   │
│   │   ├── orders/                    # 6. Orders Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── events/                # OrderCreatedEvent, StatusChangedEvent
│   │   │   ├── repositories/
│   │   │   ├── services/              # OrderService, TokenGeneratorService, KDSService
│   │   │   ├── websockets/            # OrderGateway, TokenWebSocketHandler
│   │   │   └── orders.module.ts
│   │   │
│   │   ├── payments/                  # 7. Payments Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── providers/             # RazorpayProvider, PaytmProvider, CashfreeProvider
│   │   │   ├── services/              # PaymentService, WebhookService, SettlementService
│   │   │   └── payments.module.ts
│   │   │
│   │   ├── notifications/             # 8. Notifications Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── providers/             # FirebaseFCMProvider, TwilioSMSProvider
│   │   │   ├── services/              # NotificationService, PushDispatchService
│   │   │   └── notifications.module.ts
│   │   │
│   │   ├── reviews/                   # 9. Reviews Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── repositories/
│   │   │   ├── services/              # ReviewService, VendorRatingAggregator
│   │   │   └── reviews.module.ts
│   │   │
│   │   ├── coupons/                   # 10. Coupons Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── services/              # CouponService, DiscountCalculationEngine
│   │   │   └── coupons.module.ts
│   │   │
│   │   ├── analytics/                 # 11. Analytics Module
│   │   │   ├── controllers/
│   │   │   ├── dtos/
│   │   │   ├── services/              # SalesAnalyticsService, VendorPerformanceService
│   │   │   └── analytics.module.ts
│   │   │
│   │   └── admin/                     # 12. Admin Module
│   │       ├── controllers/
│   │       ├── dtos/
│   │       ├── services/              # TenantAdminService, VendorApprovalService
│   │       └── admin.module.ts
│   │
│   ├── app.module.ts                  # Root Application Module Assembly
│   └── main.ts                        # Application Bootstrap & Server Listener
│
├── test/                              # Backend Automated Testing Suite
│   ├── unit/                          # Isolated Service Unit Tests
│   ├── integration/                   # Database & Service Integration Tests
│   └── e2e/                           # Supertest End-to-End API Tests
│
├── package.json
├── tsconfig.json
└── README.md
```

---

## 2. Modular Architecture Specifications

### 1. Authentication Module (`src/modules/auth`)
- **Responsibilities:** Handles customer phone OTP verification via Firebase, vendor/admin credential login, JWT token pair generation (15-min Access, 7-day Refresh), session invalidation, and role-based guard authorization.
- **Key Classes:** `AuthService`, `JwtStrategy`, `FirebaseIdTokenVerifier`, `TokenBlacklistService`.

### 2. Users Module (`src/modules/users`)
- **Responsibilities:** Manages user profile metadata, phone numbers, email preferences, addresses, and saved vendor favorites.
- **Key Classes:** `UserService`, `CustomerProfileRepository`, `UserAuditService`.

### 3. Vendors Module (`src/modules/vendors`)
- **Responsibilities:** Manages vendor onboarding, business profiles, dynamic operating hours, QR code token generation, thermal printer configurations, and operational statuses (`ONLINE`, `PAUSED`, `OFFLINE`).
- **Key Classes:** `VendorService`, `OperatingHoursManager`, `VendorQRGenerator`.

### 4. Menu Module (`src/modules/menu`)
- **Responsibilities:** Manages multi-level menu hierarchies (Categories -> MenuItems -> Variants -> OptionGroups -> Options). Controls item stock toggles (`in_stock` / `out_of_stock`).
- **Key Classes:** `MenuCategoryService`, `MenuItemService`, `VariantManagementService`.

### 5. Cart Module (`src/modules/cart`)
- **Responsibilities:** Manages transient customer shopping carts stored in Redis. Validates item availability, calculates subtotal, checks multi-vendor cart restrictions, and applies dynamic tax calculations.
- **Key Classes:** `RedisCartRepository`, `CartValidationEngine`, `TaxCalculationService`.

### 6. Orders Module (`src/modules/orders`)
- **Responsibilities:** Orchestrates order creation, sequential daily digital token generation per vendor, status state transitions, Kitchen Display System (KDS) live feeds, and WebSocket status broadcasts.
- **Key Classes:** `OrderService`, `TokenGeneratorService`, `OrderGateway` (WebSockets), `OrderStateEngine`.

### 7. Payments Module (`src/modules/payments`)
- **Responsibilities:** Manages payment intent creation, webhook processing for payment gateways (Razorpay, Paytm, Cashfree), idempotent payment confirmation, refund processing, and vendor commission payout splits.
- **Key Classes:** `PaymentService`, `RazorpayProvider`, `PaymentWebhookHandler`, `SettlementEngine`.

### 8. Notifications Module (`src/modules/notifications`)
- **Responsibilities:** Dispatches push notifications via Firebase Cloud Messaging (FCM) and SMS for order state updates (`READY_FOR_PICKUP`, `PREPARING`).
- **Key Classes:** `NotificationService`, `FirebaseFCMProvider`, `SMSGatewayProvider`.

### 9. Reviews Module (`src/modules/reviews`)
- **Responsibilities:** Manages customer post-fulfillment vendor ratings and dish reviews. Computes rolling average ratings for vendor profiles.
- **Key Classes:** `ReviewService`, `VendorRatingAggregator`.

### 10. Coupons Module (`src/modules/coupons`)
- **Responsibilities:** Manages discount code creation, validation, minimum order criteria, usage limits per customer, and percentage/flat discount application.
- **Key Classes:** `CouponService`, `DiscountCalculatorEngine`.

### 11. Analytics Module (`src/modules/analytics`)
- **Responsibilities:** Aggregates peak hour sales, average fulfillment latency, dish popularity metrics, and daily revenue reports for vendor and admin dashboards.
- **Key Classes:** `SalesAnalyticsService`, `VendorPerformanceAggregator`.

### 12. Admin Module (`src/modules/admin`)
- **Responsibilities:** Multi-tenant platform administration, vendor onboarding approval, commission rate overrides, system health monitoring, and audit log inspection.
- **Key Classes:** `TenantAdminService`, `VendorApprovalEngine`, `AuditLogService`.

---

## 3. Communication Patterns Between Modules
- **Synchronous Calls:** Dependency Injection services for direct query reads.
- **Asynchronous Events:** Event Emitter (`EventEmitter2`) for decoupling side effects (e.g., `OrderCreatedEvent` triggers `NotificationService` and `AnalyticsService` without blocking order creation).
- **Real-Time Push:** `OrderGateway` broadcasts order updates over WebSockets to mobile terminals.
