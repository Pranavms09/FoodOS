# FoodOS - Master Architecture Decision Log

## Overview
This registry maintains an index of all formal Architectural Decision Records (ADRs) accepted into the FoodOS codebase. Detailed ADR documents are located in [`docs/adr/`](../docs/adr).

## Architectural Decision Records Index

| ADR ID | Title | Status | Date | Primary Focus | Link |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **0001** | Use Flutter for Mobile Applications | Accepted | 2026-07-26 | Cross-Platform Vendor/Customer App | [`0001-use-flutter.md`](./adr/0001-use-flutter.md) |
| **0002** | Use PostgreSQL for Primary Relational Datastore | Accepted | 2026-07-26 | Core Financial & Token Data | [`0002-use-postgresql.md`](./adr/0002-use-postgresql.md) |
| **0003** | Use Prisma for Database ORM & Migrations | Accepted | 2026-07-26 | Type-safe Schema & Migrations | [`0003-use-prisma.md`](./adr/0003-use-prisma.md) |
| **0004** | Use WebSockets for Real-time KDS & Token Sync | Accepted | 2026-07-26 | Sub-second Live Status Updates | [`0004-use-websockets.md`](./adr/0004-use-websockets.md) |

## Decision Evaluation Framework
When proposing a new ADR:
1. Copy the standard ADR format (Status, Context, Decision, Consequences, Engineering Notes).
2. Number consecutively (e.g., `0005-use-redis.md`).
3. Add entry to this index and request review from repo codeowners ([`CODEOWNERS`](../CODEOWNERS)).

## Engineering Notes & TODOs
- [ ] Schedule bi-weekly architecture review board meetings to evaluate upcoming tech choices.
- [ ] Document future ADR for Redis Caching & Pub/Sub architecture.
- [ ] Document future ADR for Payment Gateway Integration abstraction.
