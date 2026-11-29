---
title: "A checklist for starting a small SaaS"
date: 2026-11-29
type: lesson
tags: [playbook]
---

# A checklist for starting a small SaaS

**Topics:** [[playbook]]

What a first product taught us, in the order it pays to do things. Reuse the method and patterns, never another project's code, data or secrets.

## Before coding
- Write the vision and the one paying customer. List what is **not** in version 1, for example invoicing or inventory; they can become a higher tier later.
- Pick boring, proven building blocks:
  - hosted sign-in (Clerk-like), with networkless JWT verification on the server;
  - a transactional e-mail API with domain verification;
  - managed PostgreSQL in the customers' country.

## Foundations (first PRs)
- **Tenancy.** Every row carries a tenant column, and a single `requireAccess(request)` returns tenant, actor and role. Write a test proving that another tenant gets a 404.
- **Same-origin checks** on every mutation. Set security headers globally that can only be tightened per route; see [[a-global-header-default-can-silently-weaken-a-route-s-strict]].
- **Dual database** if needed: SQLite for fast tests, PostgreSQL for production, both migrated in CI. See [[pooled-connections-break-multi-statement-sqlite-migrations]] and [[import-the-app-only-after-the-schema-exists]].
- **One verification script** (lint, types, tests, PostgreSQL suites) that prints PASS/FAIL counts. CI runs the same steps.
- **One screenshot script**: fictional data, 390 px and desktop, light and dark, failing on horizontal overflow.

## Customer communication
- [[send-transactional-email-exactly-once]]
- [[html-e-mails-that-render-everywhere]]
- [[unsubscribe-links-without-storing-the-address]] (commercial messages only)
- [[public-links-come-from-configuration-not-the-host-header]]
- [[scheduled-reminders-with-a-window-and-a-key]]
- [[new-sending-domain-dns-traps]]

## Before launch
- Draft privacy and terms pages, clearly marked as drafts, with `[to complete]` placeholders and a summary for the lawyer.
- A launch document:
  - a realistic budget, listing every database, the job runner and the backups;
  - the owner's decisions;
  - the day-one steps;
  - attestations that are never flipped just to pass a check.
- A one-page pitch with real screenshots (fictional data) to show prospects. Ask questions before selling.

## Working rules that saved time
- Small PRs, each with a full verification run before merge. Never dismiss a red test as flaky; reproduce it deterministically ([[a-counter-claim-does-not-stop-a-second-in-flight-send]]).
- Never claim a feature that is not live ("Soon" labels). Never invent statistics such as open rates.
