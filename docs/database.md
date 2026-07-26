# FoodOS - PostgreSQL Database Design & Architecture Specification

## Overview
FoodOS relies on PostgreSQL as its core transactional datastore, managed declaratively via Prisma ORM ([`database/schema/schema.prisma`](../database/schema/schema.prisma)).

---

## 1. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    TENANT ||--o{ VENDOR : "hosts"
    TENANT ||--o{ USER : "registers"
    TENANT ||--o{ COUPON : "issues"
    TENANT ||--o{ AUDIT_LOG : "records"

    VENDOR ||--o{ CATEGORY : "organizes"
    VENDOR ||--o{ MENU_ITEM : "offers"
    VENDOR ||--o{ ORDER : "receives"
    VENDOR ||--o{ VENDOR_OPERATING_HOURS : "configures"
    VENDOR ||--o{ VENDOR_STAFF : "employs"
    VENDOR ||--o{ REVIEW : "attracts"

    CATEGORY ||--o{ MENU_ITEM : "contains"
    MENU_ITEM ||--o{ MENU_ITEM_OPTION_GROUP : "has"
    MENU_ITEM_OPTION_GROUP ||--o{ MENU_ITEM_OPTION : "includes"

    USER ||--o{ ORDER : "places"
    USER ||--o{ REVIEW : "writes"
    USER ||--o{ NOTIFICATION : "receives"
    USER ||--o{ COUPON_REDEMPTION : "redeems"

    ORDER ||--|| DIGITAL_TOKEN : "generates"
    ORDER ||--|| PAYMENT : "settles"
    ORDER ||--o{ ORDER_ITEM : "contains"
    ORDER ||--o| REVIEW : "receives"

    PAYMENT ||--o{ PAYMENT_REFUND : "processes"
```

---

## 2. Naming Conventions & Mapping
- **Database Tables:** `snake_case` plural names (e.g., `digital_tokens`, `vendor_operating_hours`).
- **Database Columns:** `snake_case` names mapped using `@map("column_name")` in Prisma.
- **Prisma Models:** `PascalCase` singular names (e.g., `DigitalToken`, `VendorOperatingHours`).
- **Primary Keys:** UUID v4 string (`id String @id @default(uuid()) @db.Uuid`).
- **Foreign Keys:** Entity name + `_id` suffix (e.g., `vendor_id`, `user_id`).

---

## 3. Indexing Strategy
To guarantee sub-100ms query performance during peak lunch/dinner rushes:
- **Foreign Key B-Tree Indexes:** Explicit B-tree indexes placed on every relation foreign key (`@@index([vendorId])`, `@@index([tenantId])`).
- **Composite State Indexes:** `@@index([vendorId, status])` on `orders` table to accelerate active Kitchen Display System (KDS) feeds.
- **Unique Lookup Indexes:** Unique indexes on `slug`, `phoneNumber`, `firebaseUid`, and `transactionRef`.
- **JSONB Indexes:** GIN indexes for querying options metadata in `order_items` and raw webhook payloads.

---

## 4. Soft Delete Strategy
To maintain audit trails and financial reporting compliance:
- Critical entities (`Tenant`, `User`, `Vendor`, `Category`, `MenuItem`) implement soft deletion via `deletedAt DateTime? @map("deleted_at")`.
- Active queries automatically append `WHERE deleted_at IS NULL` via Prisma client extension middleware.
- Hard deletion is prohibited on entities tied to historical financial orders or token logs.

---

## 5. Timestamp Strategy
- Every queryable entity includes:
  - `createdAt DateTime @default(now()) @map("created_at")`
  - `updatedAt DateTime @updatedAt @map("updated_at")`
- Timezones: All timestamps stored in **UTC**. Conversion to local vendor time (e.g., IST) is performed at the presentation layer.

---

## 6. Migration Strategy
1. **Local Development:** Developers create migrations using `npx prisma migrate dev --name <descriptive_name>`.
2. **Shadow Database Verification:** CI pipeline validates migration idempotency against a temporary PostgreSQL shadow database.
3. **Production Deployment:** Production migrations run via `npx prisma migrate deploy` in zero-downtime release pipelines.
