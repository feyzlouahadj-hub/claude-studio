---
name: browser-testing
description: Test web pages in a real browser with Playwright — end-to-end flows, responsive screenshots at phone and desktop widths, light and dark, accessibility smoke checks, and visual review of the result. Use after changing a page, to reproduce a UI bug, to verify a user flow end to end, or when asked for screenshots or browser tests.
---

# Browser testing

## Setup

- Use the machine's Playwright (`require('playwright')`), or the project's `@playwright/test` if it has one. Don't add Playwright to a project that doesn't already use it without asking.
- Run against a local build with **fictional data** on a throwaway database; never against production or real accounts.
- Prefer a project-specific capture skill when the project has one (it knows how to seed data).

## Flows

- Drive the UI like a user: `getByRole`, `getByLabel`, visible text. Avoid CSS selectors tied to styling.
- Wait for outcomes (`waitForSelector('text=…')`, URL change), never fixed sleeps.
- Assert the business result too (database row, status), not only the page text.

## Responsive and theme matrix

For each changed page: 390 px and 1440 px wide, `colorScheme: 'light'` and `'dark'`, full-page screenshots. Check:
- `document.documentElement.scrollWidth > innerWidth` is false (no horizontal overflow);
- nothing truncated; touch targets ≥ 44 px; text contrast readable in dark mode.

**Open every screenshot you report on.** Never describe a capture you did not look at.

## Accessibility smoke check

- Every input has a label; buttons have accessible names; one `h1`.
- Tab through the page: focus is visible and follows the visual order.
- Optional: run axe-core in the page (`await page.addScriptTag({ path: require.resolve('axe-core') })`) when available, and report violations by impact.

## Reporting

Per page: HTTP status, overflow yes/no, issues found with the screenshot file name, and what was not checked (e.g. real iPhone Safari, VoiceOver).
