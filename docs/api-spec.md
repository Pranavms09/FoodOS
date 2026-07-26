# FoodOS - API Specification & Communication Protocol

## Standard Request & Response Format
All REST API endpoints in FoodOS accept and return `application/json` payload bodies.

### Authentication
Endpoints require JWT Bearer authentication header:
```
Authorization: Bearer <JWT_TOKEN>
```

### Standard Success Response Envelope
```json
{
  "success": true,
  "data": {},
  "timestamp": "2026-07-26T22:50:00Z"
}
```

### Standard Error Response Envelope
```json
{
  "success": false,
  "error": {
    "code": "VENDOR_NOT_FOUND",
    "message": "Vendor with ID 'vnd_123' was not found.",
    "details": []
  },
  "timestamp": "2026-07-26T22:50:00Z"
}
```

## Primary Core Endpoints

### 1. Vendor & Menu Management
- `GET /api/v1/vendors/:vendorSlug/menu` — Retrieve public vendor menu & QR details.
- `POST /api/v1/vendors/:vendorId/items` — Add menu item (Vendor Auth required).
- `PATCH /api/v1/vendors/:vendorId/items/:itemId` — Toggle item availability (`in_stock`/`out_of_stock`).

### 2. Order & Token Lifecycle
- `POST /api/v1/orders` — Create customer order & generate pending digital token.
- `GET /api/v1/orders/:orderId` — Check order & token status.
- `PATCH /api/v1/orders/:orderId/status` — Advance order status (`RECEIVED` -> `PREPARING` -> `READY` -> `COMPLETED`).

### 3. Payment Processing
- `POST /api/v1/payments/initiate` — Initiate online UPI / gateway payment intent.
- `POST /api/v1/payments/webhook` — Webhook handler for payment gateway confirmation.

## Real-Time WebSocket Events
Connection URL: `wss://api.foodos.app/ws/v1`

### Event Subscriptions
- Client emits `subscribe:vendor` -> Payload `{ "vendorId": "vnd_123" }`
- Server emits `order:created` -> Payload `{ "orderId": "ord_456", "token": "A-012", "items": [...] }`
- Server emits `token:status_changed` -> Payload `{ "token": "A-012", "status": "READY" }`

## Engineering Notes & TODOs
- [ ] Generate OpenAPI 3.0 / Swagger spec automatically from backend route definitions.
- [ ] Implement request payload validation using Zod schemas.
- [ ] Add Idempotency-Key header processing for order creation requests.
