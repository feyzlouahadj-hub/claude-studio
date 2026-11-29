---
title: "A new column on a core table breaks fixed-migration fixtures"
date: 2026-11-28
type: lesson
tags: [prisma, schema, tests]
---

# A new column on a core table breaks fixed-migration fixtures

**Topics:** [[prisma]] · [[schema]] · [[tests]]

## Symptom
dozens of unrelated tests failing with `The column <Table>.<col> does not exist` after adding one nullable column.

## Cause
many fixtures build databases from a hard-coded list of migrations, and Prisma selects every column on each query.

## Fix (verified)
put the new data in a new table (1:1 relation); old fixtures keep working. Verified: full suites green.

## Avoid
prefer new tables, or update every fixture list in the same change.
