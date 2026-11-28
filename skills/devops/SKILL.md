---
name: devops
description: Set up or fix CI/CD, GitHub Actions, Docker images, environments, secrets handling, deployments and rollbacks, while keeping hosting costs under control. Use when adding or debugging a CI workflow, containerizing an app, preparing a deployment or rollback, managing environment variables and secrets, or estimating hosting cost.
---

# DevOps

## CI (GitHub Actions)

- Run on `pull_request` and on pushes to `main` only, so a private repository stays within its included minutes; `concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }`.
- `permissions: contents: read` by default; pin third-party actions to a commit SHA; `persist-credentials: false` on checkout.
- Jobs: lint, typecheck, unit tests, then slower integration suites in a separate job. Cache dependencies (`setup-node` `cache: npm`).
- Install exact service versions the tests require (e.g. PostgreSQL 17 from the official apt repository) instead of relying on the runner's defaults.
- A red check is investigated to its root cause; re-run a job at most once. Never skip, disable or quarantine a test to get green.

## Containers

- Multi-stage builds: build stage with dev dependencies, runtime stage with production dependencies only, non-root user, explicit `HEALTHCHECK` or health route.
- Pin base images by digest for releases. No secrets in images or build args.
- Test the exact image locally before any deployment (start, health, memory under the target limit, restart, persistence).

## Secrets and configuration

- Secrets only in the host's secret store or CI secrets; `.env.example` documents names, never values.
- Configuration is validated at startup and fails fast with a clear message; a partially configured feature stays off.

## Deployments

Checklist before deploying:
1. CI green on the exact commit; migration plan reviewed (expand → contract).
2. Backup taken and a restore tested into a quarantine database.
3. Rollback path written: previous image tag, and what happens to data written by the new version.
4. Health checks and logs visible; alert on 5xx rate and failed jobs.

**Never** create billable resources, buy domains or scale up without the owner's explicit approval. Estimate monthly cost first (app instance + managed database + e-mail + domain) and state it.
