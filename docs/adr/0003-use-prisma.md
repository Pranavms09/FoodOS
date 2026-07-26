# ADR 0003: Use Prisma for Database ORM and Migration Management

## Status
Accepted

## Context
The backend API layer requires an ORM/Query Builder that provides end-to-end type safety, automated migration tracking, and developer productivity when working with PostgreSQL schemas.

## Decision
We select **Prisma** as the database ORM and migration tool for the backend service.

## Consequences

### Positive
- **Full Type Safety:** Auto-generated TypeScript types reflecting the PostgreSQL schema.
- **Migration Tracking:** Declarative schema definitions in `database/schema/schema.prisma` with automated migration scripts in `database/migrations/`.
- **Developer Experience:** Powerful visual database browser (Prisma Studio) and robust query builder interface.

### Negative
- **Cold Start Latency:** Prisma Client query engine binary footprint requires optimized Docker build layers.

## Engineering Notes & TODOs
- [ ] Maintain `schema.prisma` in `database/schema/`.
- [ ] Configure `prisma migrate dev` script for automated local database seeding.
- [ ] Benchmark heavy aggregation queries and fall back to raw SQL via `prisma.$queryRaw` where necessary.
