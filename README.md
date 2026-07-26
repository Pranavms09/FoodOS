# 🍲 FoodOS

> **The Production-Grade Operating System for Food Vendors, Canteens & Food Courts**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Build Status](https://img.shields.io/badge/CI%2FCD-Configured-success.svg)](.github/workflows/deploy.yml)
[![Architecture](https://img.shields.io/badge/Architecture-Monorepo-orange.svg)](docs/architecture.md)

---

## 🎯 Project Vision
**FoodOS** is a mobile-first, enterprise SaaS platform designed to digitize ordering, payment processing, digital token allocation, and customer pickup for food vendors, cafés, university canteens, corporate food courts, tea stalls, and street food vendors — **using only a smartphone**.

By eliminating hardware barriers (expensive POS systems, receipt printers, display kiosks), FoodOS enables any vendor to launch a high-efficiency digital kitchen in under 5 minutes.

---

## ❓ Problem Statement
Traditional food service environments suffer from chronic operational bottlenecks during peak lunch and dinner hours:
- ⏳ **Long Physical Queues:** Cash payments and hand-written receipts slow order processing down to 1–2 orders per minute.
- ❌ **Order Friction & Mix-ups:** Shouting token numbers or handing out paper slips leads to wrong orders and customer frustration.
- 💰 **High Hardware Costs:** Specialized legacy POS terminals cost hundreds of dollars upfront and require maintenance.
- 📊 **Zero Operational Visibility:** Small vendors operate without insights into top-selling dishes, peak hour footfall, or daily revenue analytics.

---

## 💡 Solution Architecture
FoodOS turns standard commodity smartphones into an intelligent **Kitchen Display System (KDS)**, **POS terminal**, and **digital token display**:

1. **Customer Experience:** Scans QR code at vendor table/stall -> Browses dynamic web menu -> Pays seamlessly via UPI/Cards -> Obtains real-time digital token status on phone.
2. **Vendor KDS (Flutter Mobile):** Receives instant order notifications -> Accepts order with single tap -> Calls token when meal is ready -> Completes fulfillment.
3. **Food Court Admin (Next.js Dashboard):** Tracks multi-tenant vendor sales, commission splits, payout settlements, and peak traffic analytics.

---

## 📂 Repository Structure

```
FoodOS/
├── apps/
│   ├── mobile-app/              # Flutter Mobile Client (Vendor KDS & Customer Token)
│   └── admin-dashboard/         # Next.js Enterprise Web Dashboard
├── backend/                     # Node.js Express/Fastify API Core & WebSocket Gateway
├── database/
│   ├── migrations/              # PostgreSQL Prisma Schema Migrations
│   └── schema/                  # Declarative Database Schema Definition (schema.prisma)
├── docs/                        # Technical Specifications & Architectural Guidelines
│   ├── adr/                     # Architectural Decision Records (ADR 0001–0004)
│   ├── vision.md                # Vision & Product Strategy
│   ├── architecture.md          # Monorepo Topology & Component Interactions
│   ├── database.md              # ER Diagrams & Multi-tenancy Architecture
│   ├── api-spec.md              # REST & WebSocket API Protocols
│   ├── roadmap.md               # 4-Phase Product & Engineering Roadmap
│   ├── decisions.md             # ADR Registry & Master Log
│   ├── deployment.md            # Docker & Infrastructure Deployment Blueprint
│   ├── testing.md               # Unit, Integration & E2E Testing Strategy
│   ├── security.md              # Security Architecture & Data Encryption
│   ├── contributing.md          # Developer Onboarding & Submission Guide
│   ├── github-labels.md         # Issue & PR Taxonomy System
│   └── engineering-standards.md # Commit & Coding Conventions
├── designs/                     # System Architecture Diagrams & UI/UX Designs
├── scripts/                     # Developer Tooling & Automation Scripts
│   ├── setup.sh                 # Environment Provisioning Script
│   ├── build.sh                 # Monorepo Build Automation
│   ├── dev.sh                   # Local Development Engine
│   └── deploy.sh                # Deployment Orchestration
├── assets/                      # Shared Logos, Icons & Graphic Assets
├── .github/                     # GitHub Actions Workflows & Templates
│   ├── workflows/               # CI/CD Pipelines (Backend, Flutter, Admin, Security)
│   └── ISSUE_TEMPLATE/         # Bug & Feature Issue Templates
├── .env.example                 # Master Environment Variables Template
├── LICENSE                      # MIT Open Source License
├── CODEOWNERS                   # Repository Path Code Owners
├── SECURITY.md                  # Vulnerability Disclosure Policy
└── .gitignore                   # Monorepo Workspace Git Ignore Rules
```

---

## 🛠️ Tech Stack

- **Mobile Client:** [Flutter](https://flutter.dev) (Dart) — Cross-platform iOS/Android KDS & Token App ([ADR 0001](docs/adr/0001-use-flutter.md))
- **Admin Dashboard:** [Next.js](https://nextjs.org) (TypeScript, React) — Enterprise Multi-tenant Web App
- **Backend Core:** [Node.js](https://nodejs.org) (TypeScript) — REST API & Event Gateway
- **Datastore:** [PostgreSQL](https://postgresql.org) — Transactional Financial & Token Database ([ADR 0002](docs/adr/0002-use-postgresql.md))
- **ORM & Migrations:** [Prisma](https://prisma.io) — Type-safe Schema & Migration Tooling ([ADR 0003](docs/adr/0003-use-prisma.md))
- **Real-Time Gateway:** [Socket.io / WebSockets](https://socket.io) — Sub-second Status Synchronization ([ADR 0004](docs/adr/0004-use-websockets.md))
- **In-Memory Cache:** [Redis](https://redis.io) — Real-Time Event Pub/Sub & Session Cache

---

## 🏗️ Architecture Overview

```
+------------------------------------------------------------------------+
|                             CLIENT APPS                                |
|  +-----------------------------------+  +---------------------------+  |
|  |     Flutter Mobile App            |  |  Next.js Admin Dashboard  |  |
|  |  (Vendor KDS / Customer Token)    |  |  (Multi-Tenant Web UI)    |  |
|  +-----------------------------------+  +---------------------------+  |
+------------------------------------------------------------------------+
                                  |
                        HTTPS / WSS Gateway
                                  |
+------------------------------------------------------------------------+
|                          BACKEND SERVICES                              |
|  +------------------------------------------------------------------+  |
|  |                   Node.js Express / Fastify                      |  |
|  |   [ Auth ]   [ Orders & Tokens ]   [ Payments ]   [ WebSockets ] |  |
|  +------------------------------------------------------------------+  |
+------------------------------------------------------------------------+
                                  |
                        Persistence & Event Bus
                                  |
+------------------------------------------------------------------------+
|                           DATA & CACHE                                 |
|  +----------------------------------+   +---------------------------+  |
|  |      PostgreSQL Datastore        |   |   Redis Pub/Sub & Cache   |  |
|  +----------------------------------+   +---------------------------+  |
+------------------------------------------------------------------------+
```

For full details, see [docs/architecture.md](docs/architecture.md).

---

## 💻 Development Workflow

### Prerequisites
- Node.js >= 20.x
- Flutter SDK >= 3.19.x
- Docker & Docker Compose
- PostgreSQL >= 15

### Quick Start
1. **Clone Repository:**
   ```bash
   git clone https://github.com/Pranavms09/FoodOS.git
   cd FoodOS
   ```
2. **Execute Onboarding Setup:**
   ```bash
   ./scripts/setup.sh
   ```
3. **Configure Environment:**
   ```bash
   cp .env.example .env
   ```
4. **Launch Local Services:**
   ```bash
   ./scripts/dev.sh
   ```

---

## 🌿 Branch Strategy

We follow a structured Git Workflow:
- `main` — Production branch. Protected. Only receives PRs from `develop` or emergency `hotfix/*`.
- `develop` — Staging / Integration branch. Target branch for all feature PRs.
- `feat/<short-name>` — New feature work.
- `fix/<short-name>` — Bug remediation.
- `hotfix/<short-name>` — Production bug fixes.

See [docs/engineering-standards.md](docs/engineering-standards.md) for full commit and branching policies.

---

## 🗺️ Product Roadmap

- **Phase 1 (MVP):** Core QR ordering flow, vendor KDS mobile app, basic digital token status, UPI payments ([ADR 0001](docs/adr/0001-use-flutter.md)–[0004](docs/adr/0004-use-websockets.md)).
- **Phase 2 (Scaling):** Enterprise admin dashboard, multi-tenant revenue settlements, thermal Bluetooth printing.
- **Phase 3 (Intelligence):** AI-based peak hour demand forecasting, customer loyalty engine.
- **Phase 4 (Enterprise):** Multi-region clustering, automated hardware kiosk display sync.

For complete roadmap milestones, see [docs/roadmap.md](docs/roadmap.md).

---

## 🤝 Contributing
Contributions are welcome! Please read [docs/contributing.md](docs/contributing.md) and adhere to our [CODEOWNERS](CODEOWNERS) policies before submitting pull requests.

---

## 📜 License
FoodOS is licensed under the [MIT License](LICENSE).

---

## 📌 Current Status & Future Plans
- **Current Status:** Foundation monorepo setup complete with architectural decision records, CI/CD pipeline blueprints, database schema specifications, and developer tooling.
- **Immediate Next Steps:** Implement Phase 1 PostgreSQL schema in `database/schema/schema.prisma` and build core order API services.
