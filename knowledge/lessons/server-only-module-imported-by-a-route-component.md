---
title: "Server-only module imported by a route component"
date: 2026-12-07
type: lesson
tags: [react-router, ci]
---

# Server-only module imported by a route component

**Topics:** [[react-router]] · [[ci]]

## Symptom
`vite build` failed: `[commonjs--resolver] Server-only module referenced by client: '../models/x.server' imported by route ...`. Type-check and tests importing the server build looked fine until the build ran.

## Cause
The route component (client code) used a constant (a list of allowed values) exported from a `*.server.ts` module. React Router strips server code only from `loader`/`action`/`headers`/`middleware`; anything else that touches a `.server` module drags it into the client bundle, which is refused.

## Fix (verified)
Move shared constants and types to a plain module (e.g. `models/agenda.ts`) imported by both the server model and the component. Build passed.

## Avoid
`.server` modules export only server functions. Run the real build (not just `tsc`) before committing route changes.
