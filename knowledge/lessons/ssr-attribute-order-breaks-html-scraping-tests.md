---
title: "SSR attribute order breaks HTML-scraping tests"
date: 2026-12-07
type: lesson
tags: [tests, react-router]
---

# SSR attribute order breaks HTML-scraping tests

**Topics:** [[tests]] · [[react-router]]

## Symptom
A test extracting a radio value with `/name="slot" value="([^"]+)"/` got `null` although the page clearly listed slots.

## Cause
React renders attributes in prop order: `<input type="radio" name="slot" required="" value="…"/>`. Any attribute between `name` and `value` breaks a strict regex.

## Fix (verified)
Use an order-tolerant pattern: `/name="slot"[^>]*value="([^"]+)"/`. Printing the matched `<input …>` tag first showed the real markup.

## Avoid
When scraping server-rendered HTML in tests, never assume attribute order; match within the tag with `[^>]*`.
