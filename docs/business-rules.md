# FoodOS - Business Rules, Lifecycles & Governance Policy

## Overview
This document specifies the mandatory business logic rules, state machine transitions, permission scopes, cancellation policies, and refund flows governing FoodOS transactions.

---

## 1. Lifecycles & State Machine Specifications

### 1.1 Order Lifecycle
State transition order:
`CREATED` -> `PAYMENT_PENDING` -> `CONFIRMED` -> `PREPARING` -> `READY_FOR_PICKUP` -> `COMPLETED` / `CANCELLED`

```mermaid
stateDiagram-v2
    [*] --> CREATED
    CREATED --> PAYMENT_PENDING : Initiate Payment
    PAYMENT_PENDING --> CONFIRMED : Payment Webhook Success
    PAYMENT_PENDING --> CANCELLED : Payment Timeout (5 Mins)
    CONFIRMED --> PREPARING : Vendor Accept Order
    PREPARING --> READY_FOR_PICKUP : Vendor Call Token
    READY_FOR_PICKUP --> COMPLETED : Customer Handover Complete
    CONFIRMED --> CANCELLED : Vendor Rejects Order
```

### 1.2 Payment Lifecycle
`INITIATED` -> `PROCESSING` -> `SUCCESS` / `FAILED` -> `REFUNDED`

- **Webhook Timeout:** Unconfirmed payments auto-expire after 5 minutes.
- **Idempotency:** Payment confirmation webhooks require unique transaction reference checks to prevent duplicate processing.

### 1.3 Digital Token Lifecycle
`GENERATED` -> `QUEUED` -> `CALLED` -> `FULFILLED`

- **Sequential Counter:** Resets to 1 at `00:00:00` vendor local time every morning.
- **Code Format:** Prefix + sequential integer (e.g., `#A-001`, `#A-002`).

---

## 2. Cancellation & Refund Rules

### 2.1 Customer-Initiated Cancellation
- **Grace Window:** Customers may cancel an order within **60 seconds** of placement *if* the vendor has not marked the order as `PREPARING`.
- **Instant Refund:** Orders cancelled during the grace window trigger automated full refund to the original payment method.

### 2.2 Vendor-Initiated Cancellation
- Vendors can reject an order if items are out of stock.
- Rejection automatically triggers an instant 100% refund to the customer and notifies them via push notification/SMS.

### 2.3 Non-Pickup Policy
- Orders marked `READY_FOR_PICKUP` that remain uncollected after 60 minutes are marked `COMPLETED` (auto-closed). No refund is provided for abandoned food orders.

---

## 3. Permissions Matrix

### 3.1 Customer Permissions
- Can create orders, initiate payments, view own token status, redeem valid coupons, and rate fulfilled orders.
- Cannot view other customers' orders or alter vendor menu prices.

### 3.2 Vendor Permissions
- `VENDOR_OPERATOR`: Can view active KDS orders, update order status (`PREPARING`, `READY`), call digital tokens.
- `VENDOR_MANAGER`: Full operator rights plus menu item creation, price adjustments, stock toggles, operating hour edits, and revenue report viewing.
