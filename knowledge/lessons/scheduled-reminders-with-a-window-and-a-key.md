---
title: "Scheduled reminders with a window and a key"
date: 2026-11-29
type: lesson
tags: [email, concurrency, tests]
---

# Scheduled reminders with a window and a key

**Topics:** [[email]] · [[concurrency]] · [[tests]]

## Symptom
"Remind the customer the day before" has to survive hourly runs that overlap, jobs that are late, and appointments that get moved.

## Fix (verified)
- **Window.** Run hourly over a window wider than the interval: for a 24-hour reminder, appointments starting in 20 to 28 hours. A late or missed run is still covered.
- **Key.** Key each reminder by record **and** time, `REMINDER:<startAt>`, through the exactly-once notice path ([[send-transactional-email-exactly-once]]). Overlapping runs send nothing more, and a moved appointment gets one new reminder.
- **Filter.** Keep only active records (confirmed, not erased) in the right tenants. Cap the batch size, and count errors per item instead of stopping the whole run.
- **Output.** The job prints counts only, never personal data, and exits non-zero on errors so the scheduler can alert.
- **Tests.** Fix `now`, place records at 10, 24 and 40 hours, run twice, move one record inside the window, and assert exactly one or two sends.

## Avoid
A narrow window equal to the run interval, which misses a reminder on any late run. A key without the time, which never reminds after a move.
