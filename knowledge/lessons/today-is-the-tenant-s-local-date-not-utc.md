---
title: "Today is the tenant's local date, not UTC"
date: 2026-12-07
type: lesson
tags: [dates, tests]
---

# Today is the tenant's local date, not UTC

**Topics:** [[dates]] · [[tests]]

## Symptom
In the evening, work due "today" showed as overdue, and 30-day windows were off by one day for a business on Eastern time.

## Cause
`today = now.toISOString().slice(0, 10)` is the UTC date. In America/Toronto, from 19 h (EST) the UTC date is already tomorrow, while due dates are stored as the business's local calendar dates.

## Fix (verified)
Compute "today" per business with its time zone (`Intl.DateTimeFormat` parts, e.g. a `localParts(now, timeZone).date` helper), then derive horizons with calendar-date arithmetic. Regression test: due date = local today, `now` = 21 h local (next day in UTC) → not overdue; the test failed before the fix and passed after.

## Avoid
Never derive a calendar date from `toISOString()` when the data uses local dates. Put a test exactly on the evening boundary; a test in the middle of the day passes either way.
