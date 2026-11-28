---
name: saas-architecture
description: Design or review multi-tenant SaaS architecture — tenancy and data isolation, authentication and roles, billing and plans, onboarding, background jobs, environments and data lifecycle. Use when starting a SaaS product or module, adding accounts, roles, subscriptions or tenants, choosing hosting or identity providers, or reviewing whether one customer could see another's data.
---

# SaaS architecture

## Tenancy and isolation

- Every business row carries a tenant key. The tenant **always** comes from the verified session, never from the URL, body or a cookie the user controls (a cookie may only *select* among memberships verified server-side).
- Every query filters by tenant; prefer a single access function (`requireAccess(request) → { tenant, actor, role }`) that every route calls, and a test that fails if a route bypasses it.
- Test isolation explicitly: tenant A cannot read, list, update or delete tenant B's records, including through IDs guessed or copied from B.

## Identity and roles

- Use a managed identity provider (Clerk, Auth0, Cognito…) rather than custom passwords. Verify its tokens server-side: signature with a pinned algorithm, issuer, audience/authorized party, expiry with small skew.
- Identify people by the provider's (issuer, subject), never by e-mail or name.
- Memberships link people to tenants with a role; invitations are single-use, expiring, bound to the invited e-mail, and stored as hashes. The last owner cannot be removed.
- Check roles server-side on every mutation; hide UI for clarity only.

## Billing

- One source of truth for entitlement (provider webhooks → local subscription row); the UI never decides access.
- Handle trial, active, past_due, cancelled and expired. Grace periods are explicit. Webhooks are idempotent and verified.
- Marketplaces (Shopify App Store, Apple, Google) impose their own billing APIs.

## Data lifecycle

- Idempotency keys on every create that can be retried (forms, webhooks, jobs).
- Soft-archive configuration with history; keep historical prices and labels on transactional records.
- Plan export and erasure per tenant from day one (Quebec Law 25, GDPR): know which tables hold personal data and how each is erased or retained.
- Backups are restored into a quarantine database and replay later erasures before reopening.

## Jobs and integrations

- Background work goes through a queue table or service with retries, backoff, leases and dedupe keys; never in a request.
- E-mail/SMS through a provider with a sandbox mode; nothing real is sent from tests or previews.

## Environments and cost

- Separate dev, preview and production configuration; secrets only in the host's secret store.
- Start on the smallest managed tiers (one app instance + managed PostgreSQL); measure before scaling. Never create billable resources without the owner's approval.

## Review questions

1. Where does the tenant come from on this request, and can the user influence it?
2. What happens if this request is sent twice, or concurrently?
3. Which personal data does this add, and how is it exported and erased?
4. What does the customer pay for, and what checks that entitlement?
