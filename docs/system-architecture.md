# FoodOS - End-to-End System Architecture & Component Data Flow

## Overview
FoodOS relies on a decoupled, event-driven data flow across client applications, core backend services, persistence datastores, real-time message brokers, push notification services, and payment gateway providers.

---

## 1. Complete System Flow Diagram

```mermaid
flowchart TD
    subgraph Client Layer
        A[Flutter Mobile App / KDS]
        B[Next.js Admin Dashboard]
    end

    subgraph Gateway & Load Balancing
        C[API Gateway / NGINX Load Balancer]
    end

    subgraph Backend Microservices
        D[Node.js Express / Fastify Backend]
        E[WebSocket Server Gateway]
    end

    subgraph Persistence & Caching
        F[Prisma ORM Layer]
        G[(PostgreSQL Database)]
        H[(Redis In-Memory Cache & Pub/Sub)]
    end

    subgraph External Infrastructure
        I[Firebase Auth & FCM Push Engine]
        J[Payment Gateway: Razorpay / Paytm]
    end

    %% Client Connections
    A -->|HTTPS REST / WSS| C
    B -->|HTTPS REST| C
    C --> D
    C --> E

    %% Backend Service Connections
    D -->|Schema Queries| F
    F -->|ACID Transactions| G
    D -->|Session & Cart Cache| H
    E <-->|Pub/Sub Realtime Sync| H

    %% External Integrations
    D -->|Verify OTP & Push FCM| I
    D -->|Initiate Payment Intent| J
    J -.->|Webhook Payment Confirmed| D
```

---

## 2. Component Pipeline Description

### 1. Flutter Mobile App / Next.js Admin
- **Role:** Primary client terminals. Flutter app serves as vendor Kitchen Display System (KDS) and customer QR ordering app. Next.js dashboard provides multi-tenant admin analytics.

### 2. API Gateway & Node.js Backend
- **Role:** Handles routing, rate limiting, request validation, authentication token verification, business logic execution, and transaction processing.

### 3. Prisma ORM & PostgreSQL Datastore
- **Role:** Type-safe database queries. PostgreSQL acts as the single source of truth for financial orders, payments, digital tokens, menu configurations, and user profiles.

### 4. Redis Cache & Pub/Sub Message Broker
- **Role:** Stores transient customer shopping carts, invalidates blacklisted JWT tokens, and acts as the event broker powering real-time WebSocket token broadcasts across multi-node backend gateways.

### 5. Firebase Authentication & Push Notifications (FCM)
- **Role:** Validates customer SMS OTP logins and broadcasts out-of-app push notifications when customer digital tokens transition to `READY_FOR_PICKUP`.

### 6. Payment Gateway Integration
- **Role:** Processes online UPI/Card payment intents and delivers signed webhooks to update order states to `CONFIRMED`.
