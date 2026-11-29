---
title: "Import the app only after the schema exists"
date: 2026-11-28
type: lesson
tags: [tests, shopify, prisma]
---

# Import the app only after the schema exists

**Topics:** [[tests]] · [[shopify]] · [[prisma]]

## Symptom
`Error obtaining session table … The table main.Session does not exist`, sometimes failing the whole test file after its tests passed.

## Cause
importing the app starts Shopify's session-storage table check before the test migrated its database.

## Fix (verified)
migrate the throwaway database at the top of the file, then import the app.

## Avoid
in tests, schema first, app import second.
