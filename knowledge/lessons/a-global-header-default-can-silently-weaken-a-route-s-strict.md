---
title: "A global header default can silently weaken a route's stricter header"
date: 2026-11-28
type: lesson
tags: [http, security, react-router]
---

# A global header default can silently weaken a route's stricter header

**Topics:** [[http]] · [[security]] · [[react-router]]

## Symptom
a page sending `Referrer-Policy: no-referrer` (token in URL) was served with `strict-origin-when-cross-origin`.

## Cause
the server entry set the referrer policy on every response after routes set theirs.

## Fix (verified)
the global default only applies when the route did not ask for a stricter value. Verified with an HTTP test on the header. Note: React Router 7 already refuses cross-site action POSTs (400) before route code runs; keep an explicit origin check for requests without `Origin`.

## Avoid
global security headers may tighten, never loosen, what a route set.
