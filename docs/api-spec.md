# FoodOS - Comprehensive REST API Endpoint Specification

## Overview
All REST API endpoints accept and return `application/json`. Requests requiring authentication must send a JWT Bearer header: `Authorization: Bearer <TOKEN>`.

---

## 1. Authentication Module (`/api/v1/auth`)

### 1.1 Verify Firebase Phone OTP & Register / Login Customer
- **Endpoint:** `/api/v1/auth/verify-otp`
- **Method:** `POST`
- **Purpose:** Verifies Firebase ID Token from phone OTP scan and returns FoodOS JWT token pair.
- **Auth Required:** No
- **Expected Request:**
  ```json
  {
    "firebaseIdToken": "eyJhbGciOiJSUzI1NiIs...",
    "fullName": "Rahul Sharma",
    "tenantSlug": "main-campus"
  }
  ```
- **Expected Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "id": "usr_9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
        "phoneNumber": "+919876543210",
        "role": "CUSTOMER"
      },
      "accessToken": "eyJhbGci...",
      "refreshToken": "eyJhbGci..."
    }
  }
  ```
- **Status Codes:** `200 OK`, `400 Bad Request`, `401 Unauthorized`

### 1.2 Vendor Operator Login
- **Endpoint:** `/api/v1/auth/vendor/login`
- **Method:** `POST`
- **Purpose:** Authenticates vendor operators and managers using phone and PIN/password.
- **Auth Required:** No
- **Expected Request:**
  ```json
  {
    "phoneNumber": "+919876543210",
    "pin": "1234"
  }
  ```
- **Expected Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "user": { "id": "usr_123", "role": "VENDOR_OPERATOR" },
      "vendor": { "id": "vnd_456", "name": "Chai Point" },
      "accessToken": "eyJhbGci..."
    }
  }
  ```
- **Status Codes:** `200 OK`, `401 Unauthorized`

---

## 2. Vendor Management Module (`/api/v1/vendors`)

### 2.1 Get Public Vendor Menu & Info
- **Endpoint:** `/api/v1/vendors/:vendorSlug/menu`
- **Method:** `GET`
- **Purpose:** Fetches vendor details, category tree, and menu item availability for customer QR scan.
- **Auth Required:** Optional
- **Expected Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "vendor": { "id": "vnd_123", "name": "Chai Point", "status": "ONLINE" },
      "categories": [
        {
          "id": "cat_001",
          "name": "Hot Beverages",
          "items": [
            { "id": "itm_101", "name": "Masala Chai", "price": 20.00, "isAvailable": true }
          ]
        }
      ]
    }
  }
  ```
- **Status Codes:** `200 OK`, `404 Not Found`

### 2.2 Toggle Vendor Operational Status
- **Endpoint:** `/api/v1/vendors/:vendorId/status`
- **Method:** `PATCH`
- **Purpose:** Toggles vendor status between `ONLINE`, `PAUSED`, and `OFFLINE`.
- **Auth Required:** Yes (`VENDOR_OPERATOR`, `VENDOR_MANAGER`)
- **Expected Request:**
  ```json
  { "status": "PAUSED" }
  ```
- **Expected Response (200 OK):**
  ```json
  { "success": true, "data": { "vendorId": "vnd_123", "status": "PAUSED" } }
  ```
- **Status Codes:** `200 OK`, `403 Forbidden`

---

## 3. Cart & Menu Module (`/api/v1/cart`)

### 3.1 Synchronize Redis Customer Cart
- **Endpoint:** `/api/v1/cart`
- **Method:** `POST`
- **Purpose:** Adds/updates customer transient cart items in Redis cache.
- **Auth Required:** Yes (`CUSTOMER`)
- **Expected Request:**
  ```json
  {
    "vendorId": "vnd_123",
    "items": [
      { "menuItemId": "itm_101", "quantity": 2, "selectedOptions": ["opt_cheese"] }
    ]
  }
  ```
- **Expected Response (200 OK):**
  ```json
  { "success": true, "data": { "subtotal": 50.00, "tax": 2.50, "total": 52.50 } }
  ```
- **Status Codes:** `200 OK`, `400 Bad Request`

---

## 4. Orders & Digital Tokens Module (`/api/v1/orders`)

### 4.1 Create Order & Generate Digital Token
- **Endpoint:** `/api/v1/orders`
- **Method:** `POST`
- **Purpose:** Creates new pending customer order and allocates digital token code (e.g. `#A-042`).
- **Auth Required:** Yes (`CUSTOMER`)
- **Expected Request:**
  ```json
  {
    "vendorId": "vnd_123",
    "items": [
      { "menuItemId": "itm_101", "quantity": 2 }
    ],
    "couponCode": "WELCOME10"
  }
  ```
- **Expected Response (201 Created):**
  ```json
  {
    "success": true,
    "data": {
      "orderId": "ord_888",
      "tokenCode": "#A-042",
      "status": "PAYMENT_PENDING",
      "totalAmount": 50.00
    }
  }
  ```
- **Status Codes:** `201 Created`, `400 Bad Request`, `409 Conflict`

### 4.2 Advance Order Status (Vendor KDS)
- **Endpoint:** `/api/v1/orders/:orderId/status`
- **Method:** `PATCH`
- **Purpose:** Advances order state (`CONFIRMED` -> `PREPARING` -> `READY_FOR_PICKUP` -> `COMPLETED`).
- **Auth Required:** Yes (`VENDOR_OPERATOR`, `VENDOR_MANAGER`)
- **Expected Request:**
  ```json
  { "status": "READY_FOR_PICKUP" }
  ```
- **Expected Response (200 OK):**
  ```json
  { "success": true, "data": { "orderId": "ord_888", "status": "READY_FOR_PICKUP" } }
  ```
- **Status Codes:** `200 OK`, `400 Bad Request`, `403 Forbidden`

---

## 5. Payments Module (`/api/v1/payments`)

### 5.1 Initiate Gateway Payment Intent
- **Endpoint:** `/api/v1/payments/initiate`
- **Method:** `POST`
- **Purpose:** Initiates Razorpay / Paytm payment order intent.
- **Auth Required:** Yes (`CUSTOMER`)
- **Expected Request:**
  ```json
  { "orderId": "ord_888", "paymentMethod": "UPI" }
  ```
- **Expected Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "paymentId": "pay_999",
      "gatewayOrderId": "order_RzP12345",
      "amount": 5000,
      "currency": "INR"
    }
  }
  ```
- **Status Codes:** `200 OK`, `400 Bad Request`

### 5.2 Payment Gateway Webhook
- **Endpoint:** `/api/v1/payments/webhook`
- **Method:** `POST`
- **Purpose:** Asynchronous payment confirmation webhook from Razorpay/Paytm.
- **Auth Required:** HMAC Signature Header Verification
- **Status Codes:** `200 OK`, `400 Invalid Signature`

---

## 6. Notifications, Reviews, Analytics & Admin

### 6.1 Submit Post-Order Vendor Review
- **Endpoint:** `/api/v1/reviews`
- **Method:** `POST`
- **Auth Required:** Yes (`CUSTOMER`)
- **Status Codes:** `201 Created`, `400 Bad Request`

### 6.2 Get Vendor Analytics Overview
- **Endpoint:** `/api/v1/analytics/vendor/:vendorId`
- **Method:** `GET`
- **Auth Required:** Yes (`VENDOR_MANAGER`, `TENANT_ADMIN`)
- **Status Codes:** `200 OK`, `403 Forbidden`
