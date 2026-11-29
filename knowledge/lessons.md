# Lessons (general)

Verified lessons only. Format and rules: `lessons-learned` skill.

### Pooled connections break multi-statement SQLite migrations — 2026-11-28
Tags: sqlite, prisma, migrations, tests
Symptom: intermittent `there is already another table or index with this name: <Table>` while applying migrations statement by statement (3 failures in 360 runs under parallel load).
Cause: a table redefinition (PRAGMA, create, copy, drop, rename) ran across several pooled connections; one still saw the old table.
Fix: open the client with `?connection_limit=1` for the migration run. Verified: 0 failures in 840 runs.
Avoid: apply SQLite migrations on a single connection.

### ON CONFLICT with a target does not cover the primary key — 2026-11-28
Tags: postgresql, concurrency, upsert
Symptom: `23505 Key (id)=(…) already exists` when two transactions insert the same logical row with `ON CONFLICT ("a","b") DO NOTHING`.
Cause: PostgreSQL only arbitrates the named index; the concurrent insert hit the primary key first.
Fix: target-less `ON CONFLICT DO NOTHING`, then check the expected row exists when the id is not derived from the arbiter columns. Made deterministic with a slow test-only index between the two unique indexes; failed before, passed after.
Avoid: for concurrent inserts, make sure every unique index that can collide is handled.

### A new column on a core table breaks fixed-migration fixtures — 2026-11-28
Tags: prisma, schema, tests
Symptom: dozens of unrelated tests failing with `The column <Table>.<col> does not exist` after adding one nullable column.
Cause: many fixtures build databases from a hard-coded list of migrations, and Prisma selects every column on each query.
Fix: put the new data in a new table (1:1 relation); old fixtures keep working. Verified: full suites green.
Avoid: prefer new tables, or update every fixture list in the same change.

### initdb refuses root; distro socket dir is not writable — 2026-11-28
Tags: postgresql, ci, linux, tests
Symptom: `pg_ctl failed: null`; server log shows `could not create lock file "/var/run/postgresql/.s.PGSQL.<port>.lock": Permission denied`.
Cause: test clusters started as a normal user with the Ubuntu default Unix-socket directory.
Fix: start test clusters with `-k <cluster folder>`; run them as a non-root user. Verified on a fresh clone.
Avoid: never rely on system socket directories or root for throwaway clusters.

### Import the app only after the schema exists — 2026-11-28
Tags: tests, shopify, prisma
Symptom: `Error obtaining session table … The table main.Session does not exist`, sometimes failing the whole test file after its tests passed.
Cause: importing the app starts Shopify's session-storage table check before the test migrated its database.
Fix: migrate the throwaway database at the top of the file, then import the app.
Avoid: in tests, schema first, app import second.

### Format a date without its time explicitly — 2026-11-28
Tags: i18n, dates, ui
Symptom: "le 1 déc. 2026, 12 h 00" where only a date was intended; "09 h 00 à 09:00" in a confirmation.
Cause: a shared `displayDate` helper used `dateStyle` and `timeStyle` together.
Fix: a dedicated `Intl.DateTimeFormat(locale, { timeZone, dateStyle: "long" })` for dates; times formatted separately. Verified in screenshots.
Avoid: check every rendered date in screenshots; format with the business's time zone.

### Spreading a verified identity into a database row — 2026-11-28
Tags: prisma, auth, security
Symptom: account creation failed with `PrismaClientValidationError` only with a real session, while unit tests (minimal identity objects) passed.
Cause: the identity object was spread into `create({ data })`; a real verified session also carries session id, auth time and e-mail.
Fix: build the row from explicit fields (`issuer`, `subject`). Caught by an HTTP test using real signed tokens.
Avoid: never spread request or session objects into writes; test with the same objects production produces.

### A global header default can silently weaken a route's stricter header — 2026-11-28
Tags: http, security, react-router
Symptom: a page sending `Referrer-Policy: no-referrer` (token in URL) was served with `strict-origin-when-cross-origin`.
Cause: the server entry set the referrer policy on every response after routes set theirs.
Fix: the global default only applies when the route did not ask for a stricter value. Verified with an HTTP test on the header. Note: React Router 7 already refuses cross-site action POSTs (400) before route code runs; keep an explicit origin check for requests without `Origin`.
Avoid: global security headers may tighten, never loosen, what a route set.
