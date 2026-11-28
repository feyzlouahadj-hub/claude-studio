---
name: automated-testing
description: Write and maintain reliable automated tests — unit, integration against real databases, HTTP-level and end-to-end — including deterministic tests for race conditions and regressions. Use when adding a feature or fixing a bug (a test must prove it), when a test is flaky or slow, when tests depend on local machine state, or when asked to improve test coverage.
---

# Automated testing

## Principles

- Every bug fix starts with a test that **fails** for the bug, then passes with the fix. Show both runs.
- Test behavior at the boundary that matters (HTTP request → database row), not private implementation details.
- Integration tests use the real engine and version (throwaway PostgreSQL cluster, temporary SQLite file), never mocks of the database.
- Fictional data only; no network (`globalThis.fetch` throws in tests); no dependency on files that exist only on one machine.

## Reproducibility checklist

A fresh clone on a different OS, as a non-root user, must pass with only documented environment variables:
- no hard-coded local paths or caches; binaries come from env vars with sensible defaults;
- databases are created per test file in a temp directory and migrated there;
- tests that import an app migrate **before** importing it (startup code may query tables);
- one command runs everything, and CI runs that same command.

## Flaky tests

"Flaky" is a symptom. Look for, in order:
1. a race the test itself creates (`Promise.all`), with a missing or wrong unique constraint / arbiter;
2. shared state between tests (same database, same port, global clock or env var not restored);
3. pooled connections where statements must share one session;
4. time: real `Date.now()` near midnight or DST, timeouts too tight for CI.

Reproduce under load (run several copies in parallel) or make it deterministic (inject a delay, a slow index, a fake clock). Never retry-until-green or mark as skipped.

## Concurrency tests

Fire the competing operations together and assert: exactly one success or the idempotent result, the loser gets the documented error (e.g. 409), no partial writes, no duplicate side effects (e-mails, audit rows).

## Speed

Keep the default suite fast; tag slow suites and run them in a separate CI job. Build once before suites that import build output.
