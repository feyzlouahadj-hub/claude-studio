---
title: "React Router actions fail behind an HTTPS proxy"
date: 2026-12-05
type: lesson
tags: [react-router, http, security]
---

# React Router actions fail behind an HTTPS proxy

**Topics:** [[react-router]] · [[http]] · [[security]]

## Symptom
On the live site every form showed "Application Error"; the data request (`/<path>.data`) answered 400 `Unexpected Server Error`. Locally everything worked. Sending the same request with `Origin: http://<domain>` succeeded; with `Origin: https://<domain>` it failed.

## Cause
React Router 7 runs a built-in CSRF check on actions (`throwIfPotentialCSRFAttack`): it compares the full `Origin` with `request.url`. Behind a TLS-terminating proxy (Caddy) the Node server builds `request.url` as `http://<domain>` (no `trust proxy` in `react-router-serve`), while browsers send `Origin: https://<domain>`. Same host, different scheme: refused. A related trap on the same stack: client navigations load data from `<path>.data`, so any code that recognises routes by pathname (`/area` vs `/area/...`) must also accept `/area.data`, and a cookie with `Path=/area` is not sent to `/area.data`.

## Fix (verified)
Set `allowedActionOrigins: ["<exact public domain>"]` in `react-router.config.ts` (no wildcard). Verified on the live site: `https` origin 202, foreign origin still 400, missing origin still refused by the app's own check.

## Avoid
- Test the production topology (TLS proxy in front, real data URLs) before declaring a form works; a local server on plain HTTP hides both traps.
- Probe a failing action with curl while varying only the `Origin` header: it separates framework CSRF refusals from app errors in one minute.
