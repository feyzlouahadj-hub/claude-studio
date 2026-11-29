---
title: "New sending domain: DNS traps"
date: 2026-11-29
type: lesson
tags: [email, dns]
---

# New sending domain: DNS traps

**Topics:** [[email]] · [[dns]]

## Symptom
Verification of a sending subdomain stayed "pending" for a long time, and the one-click DNS setup button did not appear.

## Cause
Three separate causes:
1. **The domain was just registered.** Resolvers had cached "does not exist" (NXDOMAIN) for up to the SOA negative TTL, about an hour, so the provider could not detect the registrar.
2. **A copy-paste added text to the DKIM TXT value.** The next line of instructions was pasted along with the key.
3. **The registrar had already created a DMARC record.** Adding a second one would conflict.

## Fix (verified)
- Use a **subdomain** for sending (`mail.example.com`) so its reputation stays separate from the main domain.
- After registering a domain, wait for the negative cache to expire. Check with DNS-over-HTTPS from two resolvers (for example `dns.google` and `cloudflare-dns.com`): status 3 is NXDOMAIN, and the SOA TTL in the answer says how long to wait.
- Give each DNS record in its own clearly separated block, and compare the published value byte for byte with the expected one before re-verifying.
- Check existing records (DMARC, SPF) first and merge instead of duplicating them.
- Verification can take minutes after the records are visible: re-trigger it and poll calmly.

## Avoid
Declaring a domain verified before every record shows "verified", and sending from it before then.
