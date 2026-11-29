---
title: "Format a date without its time explicitly"
date: 2026-11-28
type: lesson
tags: [i18n, dates, ui]
---

# Format a date without its time explicitly

**Topics:** [[i18n]] · [[dates]] · [[ui]]

## Symptom
"le 1 déc. 2026, 12 h 00" where only a date was intended; "09 h 00 à 09:00" in a confirmation.

## Cause
a shared `displayDate` helper used `dateStyle` and `timeStyle` together.

## Fix (verified)
a dedicated `Intl.DateTimeFormat(locale, { timeZone, dateStyle: "long" })` for dates; times formatted separately. Verified in screenshots.

## Avoid
check every rendered date in screenshots; format with the business's time zone.
