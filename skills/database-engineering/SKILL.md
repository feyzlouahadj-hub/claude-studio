---
name: database-engineering
description: Design schemas, write migrations, and make database writes correct under concurrency (transactions, isolation, idempotency, unique constraints, upserts) for PostgreSQL and SQLite, typically through Prisma. Use when changing a schema or migration, writing a query that must not double-insert or lose updates, debugging duplicate-key, deadlock or serialization errors, or reviewing data integrity.
---

# Database engineering

## Schema and migrations

- Generate migrations from the schema diff (`prisma migrate diff --from-schema-datamodel old --to-schema-datamodel new --script`) rather than writing SQL by hand; review the SQL.
- Never edit an applied migration. Add a new one.
- Prefer **adding a table** to adding a column to a hot table when fixtures or old databases are built from a fixed migration list: Prisma selects every column, so one new column breaks every database that lacks it.
- Destructive changes in two steps: expand (add, backfill, dual-write) then contract (remove) in a later release.
- Keep each provider's history independent when a project targets both SQLite and PostgreSQL; run the drift check in CI.

## Correct writes under concurrency

- Use transactions for multi-row invariants. On PostgreSQL, `Serializable` plus a bounded retry on serialization failures (P2034 / 40001) is the simplest correct default.
- Encode invariants as **constraints** (unique, foreign key, check), not only as reads before writes.
- Idempotency: a client key stored with a unique constraint; a replay with the same content returns the existing row, a different content is refused (409).
- `INSERT … ON CONFLICT (cols) DO NOTHING` on PostgreSQL only arbitrates *that* index. If another unique index (often the primary key) can collide first under concurrency, the insert raises 23505. Either use a target-less `ON CONFLICT DO NOTHING` **and** verify the expected row exists afterwards, or make the key derivation match the arbiter.
- Claim work with conditional updates (`UPDATE … WHERE state = 'PENDING'` and check the affected count) instead of read-then-write.
- Lock order must be identical everywhere (e.g. parent case before child booking) to avoid deadlocks.

## SQLite specifics

- One writer at a time: serialize writes in-process and set a busy timeout.
- Apply migrations statement by statement on a **single connection** (`?connection_limit=1`): table redefinitions (PRAGMA, create, copy, drop, rename) must share one session.
- `DATETIME` is text; store UTC and convert at the edges.

## Testing

- Every invariant gets a concurrent test (`Promise.all` of the competing operations) asserting exactly one winner and no partial writes.
- Make races deterministic when possible (e.g. a slow test-only index or an injected delay between the two critical statements), and show the test failing before the fix.
- Test on the production engine and version (PostgreSQL major version pinned in CI).
