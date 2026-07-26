# FoodOS - System Architecture & Topography

## Overview
FoodOS is built using a modern, decoupled monorepo architecture. It separates client applications ([`apps/mobile-app`](../apps/mobile-app) and [`apps/admin-dashboard`](../apps/admin-dashboard)) from core microservices and backend API layers ([`backend`](../backend)).

## System Component Diagram

```
+-----------------------------------------------------------------------+
|                             CLIENT LAYER                              |
|  +---------------------------------+   +---------------------------+  |
|  |       Flutter Mobile App        |   |   Next.js Admin Dashboard |  |
|  |  (Vendor KDS / Customer Token)  |   |  (Multi-Tenant Analytics) |  |
|  +---------------------------------+   +---------------------------+  |
+-----------------------------------------------------------------------+
                                   |
                         HTTPS / WSS Gateway
                                   |
+-----------------------------------------------------------------------+
|                            BACKEND SERVICES                           |
|  +-----------------------------------------------------------------+  |
|  |                       Node.js API Gateway                       |  |
|  |  +-------------------+  +------------------+  +--------------+  |  |
|  |  |  Auth & Multi-    |  | Order & Token    |  | Payment      |  |  |
|  |  |  Tenant Engine    |  | Lifecycle        |  | Gateway      |  |  |
|  |  +-------------------+  +------------------+  +--------------+  |  |
|  |  +-------------------+  +------------------+                    |  |
|  |  | WebSocket Realtime|  | Notification     |                    |  |
|  |  | Gateway (Socket)  |  | Engine           |                    |  |
|  |  +-------------------+  +------------------+                    |  |
|  +-----------------------------------------------------------------+  |
+-----------------------------------------------------------------------+
                                   |
                        Persistence & Event Bus
                                   |
+-----------------------------------------------------------------------+
|                            DATA STORAGE                               |
|  +--------------------------------+   +----------------------------+  |
|  |      PostgreSQL Datastore      |   |    Redis Pub/Sub & Cache   |  |
|  |  (Managed Schema via Prisma)   |   |   (Session & Realtime Sync)|  |
|  +--------------------------------+   +----------------------------+  |
+-----------------------------------------------------------------------+
```

## Directory Structure Mapping
- [`apps/mobile-app`](../apps/mobile-app): Cross-platform Flutter client for vendors and customers.
- [`apps/admin-dashboard`](../apps/admin-dashboard): Next.js enterprise web dashboard for multi-vendor admins.
- [`backend`](../backend): Express/Fastify Node.js API server handling business logic.
- [`database`](../database): Prisma schema definitions and migration scripts.
- [`docs`](../docs): Architectural specifications, ADRs, and guidelines.

## Key Technical Decisions
1. **Monorepo Strategy:** Single repository housing applications, backend, database scripts, and shared tooling for streamlined CI/CD.
2. **Real-time Event Architecture:** Socket.io gateway linked with Redis Pub/Sub for sub-second token status dispatch.
3. **Containerized Deployment:** Dockerized microservices deployed on Kubernetes / Cloud Run.

## Engineering Notes & TODOs
- [ ] Define API Gateway rate limiting per tenant.
- [ ] Establish gRPC interfaces for inter-service communication as backend scales.
- [ ] Implement open telemetry tracing across mobile and backend transactions.
