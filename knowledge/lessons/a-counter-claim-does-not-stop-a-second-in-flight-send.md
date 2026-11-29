---
title: "A counter claim does not stop a second in-flight send"
date: 2026-11-29
type: lesson
tags: [concurrency, tests]
---

# A counter claim does not stop a second in-flight send

**Topics:** [[concurrency]] · [[tests]]

## Symptom
CI failed on "two simultaneous clicks send a single e-mail": two provider calls instead of one. The test passed locally every time, because it depended on timing.

## Cause
The send was "claimed" with `updateMany where { id, state: QUEUED, attempts: n }` then `attempts + 1`. The row stayed `QUEUED`. A second caller that read the row *after* that claim saw `attempts = n + 1` and still `QUEUED`, so it claimed again and sent while the first request was still in flight. The optimistic counter protects against two simultaneous claims, not against a later one.

## Fix (verified)
The claim moves the row to an in-flight state: `SENDING` plus `claimedAt`. Any other caller skips it. The provider result then sets `SENT`, `FAILED` or `QUEUED` (retryable). A `SENDING` claim older than a timeout (a crash) can be taken again, with the same idempotency key, so the e-mail still goes out once.

Deterministic test: the fake `fetch` holds the first call on a promise gate, the second call runs to completion meanwhile, then the gate is released. The test failed before the fix (second state `SENT`, 2 calls) and passed after.

## Avoid
- A claim must change the state that other callers check, not only a counter.
- Make an in-flight state explicit, and give it a timeout so a crash cannot block it forever.
- Test races with an explicit gate that holds one operation open. Never rely on `Promise.all` timing.
