# ADR 0002: Use PostgreSQL for Primary Relational Datastore

## Status
Accepted

## Context
FoodOS handles core financial transactions, order lifecycles, digital token generation, and multi-tenant vendor analytics. The storage engine must support:
- Strict ACID compliance for payment settlements and order token uniqueness.
- Complex relational queries spanning vendors, menus, modifiers, orders, payments, and multi-location canteens.
- JSONB support for dynamic menu configurations and custom vendor metadata.
- Row-Level Security (RLS) and connection pooling under bursty lunch/dinner peak loads.

## Decision
We select **PostgreSQL** as the primary relational database engine for FoodOS.

## Consequences

### Positive
- **Financial Integrity:** Strong transactional guarantees and constraint enforcement preventing duplicate token IDs.
- **Extensibility:** Support for PostGIS (geographic vendor discovery) and JSONB indexing.
- **Enterprise Ecosystem:** Native support across major cloud managed database providers (AWS RDS, GCP Cloud SQL, Supabase).

### Negative
- **Operational Overhead:** Requires connection pooling configuration (e.g., PgBouncer) during high-concurrency peak hours.

## Engineering Notes & TODOs
- [ ] Configure database connection pooling via PgBouncer / Prisma Accelerate.
- [ ] Define multi-tenant partitioning strategy by `tenant_id` / `vendor_id`.
- [ ] Implement automated nightly backup schedules and point-in-time recovery (PITR).
