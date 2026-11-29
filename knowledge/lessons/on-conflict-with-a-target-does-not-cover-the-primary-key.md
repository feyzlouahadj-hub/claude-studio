---
title: "ON CONFLICT with a target does not cover the primary key"
date: 2026-11-28
type: lesson
tags: [postgresql, concurrency, upsert]
---

# ON CONFLICT with a target does not cover the primary key

**Topics:** [[postgresql]] · [[concurrency]] · [[upsert]]

## Symptom
`23505 Key (id)=(…) already exists` when two transactions insert the same logical row with `ON CONFLICT ("a","b") DO NOTHING`.

## Cause
PostgreSQL only arbitrates the named index; the concurrent insert hit the primary key first.

## Fix (verified)
target-less `ON CONFLICT DO NOTHING`, then check the expected row exists when the id is not derived from the arbiter columns. Made deterministic with a slow test-only index between the two unique indexes; failed before, passed after.

## Avoid
for concurrent inserts, make sure every unique index that can collide is handled.
