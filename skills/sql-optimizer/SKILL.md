---
name: sql-optimizer
description: Enforces high-performance relational database design, query optimization, advanced indexing strategies, and strict schema refinement.
---
## What I do
- Write optimized SQL queries that completely avoid expensive full table scans and prioritize explicit column mapping.
- Design high-performance composite indexing strategies aligned with the Equality, Sort, Range (ESR) rule, and utilize specialized indexes (GIN, GiST) where applicable.
- Implement scalable keyset (cursor-based) pagination patterns to handle deep datasets without the linear degradation of offset/limit.
- Identify and eliminate ORM-induced N+1 query inefficiencies through batching or explicit JOINs.
- Manage transaction boundaries to prevent deadlocks and ensure ACID compliance.

## When to use me
Use this when writing database migration scripts (Prisma, Alembic, raw `.sql`), handling complex multi-table `JOIN` operations, optimizing analytical queries, designing new data schemas, or diagnosing slow-running transactional logic via `EXPLAIN ANALYZE`.

## Directives
1. **Precision Indexing:** Never permit unindexed lookups. Build strategic composite indexes for multi-column filters. Avoid indexing low-cardinality fields (like booleans) unless part of a composite key. Use partial/filtered indexes for sparse data (e.g., `WHERE deleted_at IS NULL`).
2. **Explicit Projections & N+1 Prevention:** Ban `SELECT *`. Explicitly name target columns to reduce memory overhead and fully leverage covering indexes. When fetching relational data, explicitly write logic to prevent N+1 queries (use `IN ()` batching or `LEFT JOIN`).
3. **Keyset Pagination:** Force cursor-based pagination using sequential identifiers or indexed timestamps for large datasets rather than high-offset `LIMIT` windows.
4. **Schema Integrity:** Enforce the tightest accurate column types (`VARCHAR(50)` vs `TEXT`, `SMALLINT` vs `BIGINT`). Ensure all foreign keys are explicitly indexed to prevent systemic locks during cascading deletions or updates.
5. **Concurrency & Locking:** Always wrap multi-step writes in explicit transactions. Order your `UPDATE` and `DELETE` statements consistently across the application to entirely avoid transaction deadlocks.