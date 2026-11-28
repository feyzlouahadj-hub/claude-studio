---
name: performance-optimization
description: Find and fix performance problems with measurements — slow pages, Core Web Vitals, large bundles, slow API endpoints, N+1 or slow database queries, memory growth. Use when something is slow, before and after an optimization, when a page or endpoint must meet a speed target, or when asked to optimize performance.
---

# Performance optimization

**Measure, change one thing, measure again.** No optimization without a before/after number on the same machine and data.

## 1. Measure

- Web: Lighthouse (mobile, throttled) or Playwright traces; record LCP, INP, CLS, total JS transferred. Targets: LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
- Server: time per endpoint (p50/p95) with realistic data; log query counts per request.
- Database: `EXPLAIN (ANALYZE, BUFFERS)` on PostgreSQL; look for sequential scans on large tables and row-count misestimates.
- Memory: heap snapshots or RSS over time under a repeated workload; a container limit (e.g. 512 MiB) is a hard budget.

## 2. Usual causes, in order of payoff

1. Database: missing index on a filter/join column, N+1 queries (fetch with `include`/joins or batch by IDs), unbounded lists (paginate).
2. Payload: over-fetching columns, uncompressed responses, large JSON in loaders.
3. Front end: render-blocking scripts and fonts, unoptimized images (size, format, `loading="lazy"`, explicit dimensions), large dependencies (check the bundle report; import only what's used), hydration of static content.
4. Work in the request path that belongs in a background job.
5. Caching: HTTP caching for public static assets; never cache personal data (`private, no-store`).

## 3. Verify

- Same measurement, same conditions; report before → after.
- Run the full test suite: performance work must not change behavior.
- Add a guard where cheap (query-count assertion, bundle-size budget in CI).
