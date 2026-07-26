# FoodOS - Database Architecture & Schema Specification

## Overview
FoodOS utilizes PostgreSQL as its primary transactional database. The schema is managed declaratively using Prisma ORM located in [`database/schema/schema.prisma`](../database/schema). All schema changes must be processed through Prisma migrations stored in [`database/migrations`](../database/migrations).

## Core Data Entities & ER Overview

```
 +--------------------+       +--------------------+       +--------------------+
 |       Tenant       |1    * |       Vendor       |1    * |      MenuItem      |
 |--------------------|-------|--------------------|-------|--------------------|
 | id (PK)            |       | id (PK)            |       | id (PK)            |
 | name               |       | tenant_id (FK)     |       | vendor_id (FK)     |
 | slug               |       | name               |       | name               |
 | status             |       | qr_code_url        |       | price              |
 +--------------------+       +--------------------+       | is_available       |
                                         |1                +--------------------+
                                         |                          |1
                                         |*                         |*
                              +--------------------+       +--------------------+
                              |       Order        |1    * |     OrderItem      |
                              |--------------------|-------|--------------------|
                              | id (PK)            |       | id (PK)            |
                              | vendor_id (FK)     |       | order_id (FK)      |
                              | token_number       |       | menu_item_id (FK)  |
                              | total_amount       |       | quantity           |
                              | status             |       | unit_price         |
                              +--------------------+       +--------------------+
                                         |1
                                         |1
                              +--------------------+
                              |      Payment       |
                              |--------------------|
                              | id (PK)            |
                              | order_id (FK)      |
                              | payment_gateway_id |
                              | status             |
                              +--------------------+
```

## Multi-Tenancy Strategy
FoodOS enforces multi-tenancy at the row level via `tenant_id` and `vendor_id` foreign keys. Database policies and Prisma middleware automatically append multi-tenant scoping filters to query contexts.

## Token Generation Algorithm
To prevent order collisions during peak lunch hours:
- Daily token counter resets at `00:00:00` per vendor.
- Token numbers are sequential integers formatted per vendor (e.g., `#A-042`).
- Strict database constraints guarantee token uniqueness for active uncompleted orders.

## Migration Workflow
1. Modify [`database/schema/schema.prisma`](../database/schema).
2. Execute `./scripts/dev.sh` or run `npx prisma migrate dev --name <migration_name>`.
3. Validate auto-generated migration SQL inside [`database/migrations`](../database/migrations).

## Engineering Notes & TODOs
- [ ] Implement database table partitioning for `orders` and `payments` tables by month.
- [ ] Add PostgreSQL full-text search indexes on menu items.
- [ ] Set up automated read replicas for analytics queries from [`apps/admin-dashboard`](../apps/admin-dashboard).
