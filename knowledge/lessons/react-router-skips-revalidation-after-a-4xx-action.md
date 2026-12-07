---
title: "React Router skips revalidation after a 4xx action"
date: 2026-12-07
type: lesson
tags: [react-router, ui]
---

# React Router skips revalidation after a 4xx action

**Topics:** [[react-router]] · [[ui]]

## Symptom
A booking form refused with 409 ("this time was just taken") kept showing the same free times: the time that had just been taken was still offered after the error.

## Cause
React Router 7 does not re-run loaders when an action returns a 4xx/5xx response (`defaultShouldRevalidate` is false). The page keeps its stale loader data.

## Fix (verified)
Export `shouldRevalidate` on the route:
```ts
export const shouldRevalidate: ShouldRevalidateFunction = ({ formMethod, defaultShouldRevalidate }) =>
  formMethod?.toUpperCase() === "POST" || defaultShouldRevalidate;
```
Verified with a test that books the same slot twice: the second attempt gets the error and the refreshed list no longer contains the slot. Keep uncontrolled inputs unkeyed so what the user typed survives the reload.

## Avoid
Any form whose loader shows availability or versions must revalidate after a refused POST.
