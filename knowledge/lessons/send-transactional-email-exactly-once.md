---
title: "Send transactional e-mail exactly once"
date: 2026-11-29
type: lesson
tags: [email, concurrency, security]
---

# Send transactional e-mail exactly once

**Topics:** [[email]] · [[concurrency]] · [[security]]

## Symptom
Customer e-mails (confirmation, "car ready", report, reminders) must never go out twice, even after a double click, two clicks at once, a retry after a provider outage or a crash mid-send. They must also never reach real customers by accident while you are testing.

## Cause
Without a durable record, every click or retry calls the provider again. Without explicit modes, one environment variable decides whether real people get e-mail.

## Fix (verified)
- **One notice row per (record, kind).** Use a unique key, for example `(bookingId, kind)`. Create it, or find it on a duplicate-key error. Encode the variant into the kind when it matters, for example `RESCHEDULED:<new time>` or `REMINDER:<recommendation id>`.
- **Stable idempotency key.** Send `Idempotency-Key = sha256(notice id)` to the provider. A retry then never yields a second e-mail. Keep the payload deterministic for a given notice (no "today" in the text), or the provider rejects the retry.
- **Claim before sending.** Move the notice to `SENDING` with `claimedAt`. After the provider answers, set `SENT` (with the provider id and `sentAt`), `FAILED` (permanent refusal) or back to `QUEUED` (outage). A stale claim can be taken again after a few minutes. See [[a-counter-claim-does-not-stop-a-second-in-flight-send]].
- **Three modes:**
  - `off` (default): record `SIMULATED` and show a preview.
  - `test`: real sends, only to an allowlist of the owner's addresses. Every other recipient is refused before the network (`NOT_ALLOWED`).
  - `live`: needs a **second** explicit setting, for example `..._LIVE_CONFIRM=send-real-customer-emails`, so one typo cannot e-mail customers.
- **Least privilege.** The app gets a sending-only API key restricted to the sending domain. Turn off open and click tracking unless it is truly needed.
- **The business action never depends on the e-mail.** If the send fails, the booking change still stands, and the staff are told the e-mail did not go out.

Verified with fake-provider tests: one send per notice, retry reuses the key, outage then retry, permanent refusal, a concurrent click held in flight, test allowlist, live lock.

## Avoid
- Calling the e-mail API straight from a button handler, with no notice row.
- Sending to anyone while there is a single on/off switch.
- Putting the current date or other volatile text into a payload that may be retried.
