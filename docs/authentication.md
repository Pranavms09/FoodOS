# FoodOS - Authentication & Role-Based Access Control (RBAC) Architecture

## Overview
FoodOS implements a **Hybrid Authentication Model**. Mobile customers authenticate via **Firebase Phone Authentication (OTP)** for zero-friction sign-in. Vendor operators, managers, and system administrators authenticate via FoodOS credentials. 

Upon successful verification, the backend issues signed **JWT Token Pairs** for API authorization.

---

## 1. Authentication Flow Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer / Vendor
    participant App as Flutter / Web App
    participant Firebase as Firebase Auth
    participant API as Backend API
    participant DB as PostgreSQL

    Customer->>App: Enter Phone Number
    App->>Firebase: Request SMS OTP
    Firebase-->>Customer: Send 6-Digit SMS Code
    Customer->>App: Enter OTP Code
    App->>Firebase: Verify OTP
    Firebase-->>App: Return Firebase ID Token
    App->>API: POST /api/v1/auth/verify-otp { firebaseIdToken }
    API->>Firebase: Validate ID Token Signature
    API->>DB: Find or Create User (role: CUSTOMER)
    API-->>App: Issue FoodOS Access Token (15m) & Refresh Token (7d)
    App->>API: Subsequent API Requests with Authorization: Bearer <AccessToken>
```

---

## 2. JWT Token Specification

### Access Token Payload
- **Algorithm:** RS256 / HS256
- **Expiration:** 15 Minutes
- **Structure:**
  ```json
  {
    "sub": "usr_9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
    "tenantId": "tnt_111",
    "role": "CUSTOMER",
    "vendorIds": ["vnd_456"],
    "iat": 1722030000,
    "exp": 1722030900
  }
  ```

### Refresh Token Policy
- **Expiration:** 7 Days (Stored in HTTP-only, SameSite=Strict secure cookie or encrypted mobile storage).
- **Rotation:** Re-issued on every token refresh (`POST /api/v1/auth/refresh`). Invalidated on logout or password reset.

---

## 3. Role-Based Access Control (RBAC) Matrix

| User Role | Description | Scope & Permissions |
| :--- | :--- | :--- |
| **`CUSTOMER`** | End user placing QR orders | Place orders, view own order status/digital token, submit vendor reviews, manage cart. |
| **`VENDOR_OPERATOR`** | Counter staff / Kitchen staff | View vendor Kitchen Display System (KDS), update order status (`PREPARING`, `READY`), call digital tokens. |
| **`VENDOR_MANAGER`** | Store owner / Canteen manager | Manage menu items/stock toggles, set operating hours, view vendor sales analytics, refund orders. |
| **`TENANT_ADMIN`** | Canteen complex / Food court admin | Onboard new vendors, set commission rates, view multi-tenant revenue reports, manage coupons. |
| **`SUPER_ADMIN`** | FoodOS platform superuser | Global system administration, tenant suspension, platform-wide audit inspection. |

---

## 4. Security Guards & Enforcers
- **`JwtAuthGuard`:** Validates token signature, expiration, and blacklist status in Redis.
- **`RolesGuard`:** Enforces required roles on endpoints using annotations (e.g., `@Roles(UserRole.VENDOR_OPERATOR)`).
- **`TenantIsolationGuard`:** Ensures authenticated users can only access data belonging to their assigned `tenant_id` and `vendor_id`.
