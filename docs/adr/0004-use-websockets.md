# ADR 0004: Use WebSockets for Real-time Kitchen & Token Notifications

## Status
Accepted

## Context
FoodOS operates in real-time environment where kitchen display screens (KDS) and customer smartphone screens must update instantly as order statuses transition (e.g., `ORDERED` -> `PREPARING` -> `READY_FOR_PICKUP` -> `COMPLETED`). Polling REST APIs creates unacceptable backend load during peak meal hours.

## Decision
We adopt **WebSockets** (backed by Socket.io / Redis Pub/Sub) for real-time bidirectional messaging between backend services and client applications.

## Consequences

### Positive
- **Instant Status Updates:** Sub-100ms latency for order state transitions.
- **Reduced Overhead:** Eliminates HTTP polling requests from hundreds of active vendors and customer devices.
- **Horizontal Scale:** Redis Pub/Sub backend enables seamless multi-node WebSocket gateway scaling.

### Negative
- **Stateful Connections:** Requires heartbeats, connection reconnection logic on mobile, and sticky sessions / Redis adapter for gateway routing.

## Engineering Notes & TODOs
- [ ] Implement exponential backoff reconnect logic in Flutter mobile client.
- [ ] Deploy Redis Pub/Sub channel architecture for multi-tenant isolation (`vendor:{vendor_id}:orders`).
- [ ] Establish fallback to Server-Sent Events (SSE) or HTTP polling if WebSocket handshake fails.
