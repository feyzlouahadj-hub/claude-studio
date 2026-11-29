---
title: "Public links come from configuration, not the Host header"
date: 2026-11-29
type: lesson
tags: [email, security, http]
---

# Public links come from configuration, not the Host header

**Topics:** [[email]] · [[security]] · [[http]]

## Symptom
Links in e-mails (booking page, unsubscribe) were about to be built from `new URL(request.url).origin`.

## Cause
The Host header is chosen by the caller. A forged Host sends real customers a link to an attacker's site, inside a genuine e-mail.

## Fix (verified)
- Read the public origin from configuration, for example `PUBLIC_URL`.
- Accept only `https:`, or `http:` on localhost, and keep only the origin.
- When the origin is missing, leave the link out ("call us"), or refuse to send when the link is mandatory.

Verified with a test that `http://evil.example` and a missing value give no link.

## Avoid
Any `request.url`, `Host` or `X-Forwarded-Host` in content that leaves the server.
