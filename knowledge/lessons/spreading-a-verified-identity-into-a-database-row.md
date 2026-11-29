---
title: "Spreading a verified identity into a database row"
date: 2026-11-28
type: lesson
tags: [prisma, auth, security]
---

# Spreading a verified identity into a database row

**Topics:** [[prisma]] · [[auth]] · [[security]]

## Symptom
account creation failed with `PrismaClientValidationError` only with a real session, while unit tests (minimal identity objects) passed.

## Cause
the identity object was spread into `create({ data })`; a real verified session also carries session id, auth time and e-mail.

## Fix (verified)
build the row from explicit fields (`issuer`, `subject`). Caught by an HTTP test using real signed tokens.

## Avoid
never spread request or session objects into writes; test with the same objects production produces.
