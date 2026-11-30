---
title: "An error class from one Prisma client misses the other's errors"
date: 2026-11-30
type: lesson
tags: [prisma, postgresql, tests]
---

# An error class from one Prisma client misses the other's errors

**Topics:** [[prisma]] · [[postgresql]] · [[tests]]

## Symptom
An idempotent "create or find existing" helper worked in every test, but in production every second call failed. A scheduled job that re-ran each hour counted already-handled rows as errors, and a repeated user click returned a server error.

## Cause
The app generates two Prisma clients: SQLite (tests, local) and PostgreSQL (production). The unique-violation branch tested `error instanceof Prisma.PrismaClientKnownRequestError`, with `Prisma` imported from the default (SQLite) client. Errors thrown by the separately generated PostgreSQL client are instances of a different class, so the `P2002` branch was skipped and the error re-thrown. The unit tests ran on SQLite only, so they could not see it.

## Fix (verified)
Compare the code, not the class: `if ((error as { code?: string })?.code !== "P2002") throw error;`. A regression test now creates the same row twice through the PostgreSQL client. The bug was found by running the production stack end to end (real PostgreSQL, the real job twice in a row): the job then reported 0 errors.

## Avoid
- Never use `instanceof` on Prisma error classes when more than one generated client exists; check `error.code`.
- Run each idempotent path at least twice against the production database engine, not only the test engine.
