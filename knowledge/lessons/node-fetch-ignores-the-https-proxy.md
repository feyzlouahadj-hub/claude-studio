---
title: "Node fetch ignores the HTTPS proxy"
date: 2026-11-29
type: lesson
tags: [linux, http]
---

# Node fetch ignores the HTTPS proxy

**Topics:** [[linux]] · [[http]]

## Symptom
In a sandbox where outbound traffic goes through a proxy, `curl` reached the API, but Node's `fetch` failed with `ENOTFOUND`. The send was then recorded as uncertain.

## Cause
Node's built-in `fetch` (undici) does not read `HTTPS_PROXY`/`HTTP_PROXY` by default.

## Fix (verified)
Run the script with `NODE_USE_ENV_PROXY=1` (Node 22.21 and later). The same call then returned the API's real status. Treat a network error before any response as retryable, with the same idempotency key.

## Avoid
Concluding that the API or the DNS is down when only Node fails. Compare with `curl` first.
