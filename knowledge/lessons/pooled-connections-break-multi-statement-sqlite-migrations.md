---
title: "Pooled connections break multi-statement SQLite migrations"
date: 2026-11-28
type: lesson
tags: [sqlite, prisma, migrations, tests]
---

# Pooled connections break multi-statement SQLite migrations

**Topics:** [[sqlite]] · [[prisma]] · [[migrations]] · [[tests]]

## Symptom
intermittent `there is already another table or index with this name: <Table>` while applying migrations statement by statement (3 failures in 360 runs under parallel load).

## Cause
a table redefinition (PRAGMA, create, copy, drop, rename) ran across several pooled connections; one still saw the old table.

## Fix (verified)
open the client with `?connection_limit=1` for the migration run. Verified: 0 failures in 840 runs.

## Avoid
apply SQLite migrations on a single connection.
