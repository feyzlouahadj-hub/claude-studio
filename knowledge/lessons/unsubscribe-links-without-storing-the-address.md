---
title: "Unsubscribe links without storing the address"
date: 2026-11-29
type: lesson
tags: [email, security, privacy]
---

# Unsubscribe links without storing the address

**Topics:** [[email]] · [[security]] · [[privacy]]

## Symptom
Commercial messages, such as maintenance reminders or marketing, legally need a working one-click unsubscribe (Canada's anti-spam law; similar rules elsewhere). A naive link puts the e-mail address in the URL. Mail scanners also open links, which unsubscribes people by accident.

## Cause
Building the link from the raw address, and acting on a GET request.

## Fix (verified)
- **Token** = `<scope id>.<digest>.<signature>`:
  - the digest is `HMAC(derivedKey, "email:" + normalized address)`;
  - the signature is `HMAC(derivedKey, scopeId + digest)`, truncated, and compared in constant time;
  - the key is derived from the app's privacy key for this one purpose.
- **Store only `(scope id, digest)`** in an opt-out table. The address never appears in the link or the database.
- **Two steps.** GET shows the page and changes nothing; a POST button records the opt-out, idempotently. The page sends `no-store`, `no-referrer` and `noindex`.
- **Enforce on both sides.** Filter opted-out people out of the "to contact" list, and refuse the send server-side.
- **Refuse to send a commercial message when the public origin that builds the link is not configured.** Service messages (confirmation, receipt, "ready") are not commercial and do not need the link.

Verified: forged or foreign tokens are refused, reading the link changes nothing, repeated opt-outs are harmless, only the digest is stored, and sends to opted-out people are refused.

## Avoid
- Unsubscribing on GET.
- Putting addresses or plain ids in the link.
- Building links from the request's Host header; see [[public-links-come-from-configuration-not-the-host-header]].
