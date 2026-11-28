---
name: clean-product-ui
description: Design or restyle product screens in a very clean, modern, Uber-like style (one primary action, strong type, monochrome plus one accent, mobile first, light and dark). Use when building or reviewing any user-facing page or component of the user's products, especially CarCare, or when asked for a cleaner, simpler or more modern interface.
---

# Clean product UI (Uber-like)

Inspired by the clarity of Uber's apps, never copying its brand: no Uber logo, name, typeface files, colors or screens.

## Principles

1. **One job per screen.** One primary action, visually dominant (full-width on mobile). Secondary actions are text buttons or in a menu.
2. **Content first.** Remove decoration, borders and boxes that don't separate meaning. Whitespace groups things.
3. **Strong typography.** Large, bold headings (28–36 px mobile), 16–17 px body, at most 3 sizes per screen. System or Inter font.
4. **Monochrome plus one accent.** Near-black text on white (and the reverse in dark), greys for secondary text, one accent color reserved for the primary action and the current state.
5. **Big targets.** At least 48 px high for buttons and list rows; inputs 48–56 px.
6. **Progressive steps.** Long tasks become short steps (where → when → who → confirm) with the current choice summarized at the top.
7. **Immediate feedback.** Pressed states, skeletons instead of spinners for content, optimistic updates where safe, plain-language errors next to the field.
8. **Bottom-anchored primary action** on mobile flows (sticky footer with safe-area padding).

## Tokens (starting point)

```css
:root {
  --bg: #ffffff; --surface: #f6f6f6; --ink: #0f0f0f; --muted: #6b6b6b;
  --line: #e8e8e8; --accent: #0b6e4f; --accent-ink: #ffffff; --danger: #c62828;
  --radius: 12px; --space: 8px;
}
@media (prefers-color-scheme: dark) {
  :root { --bg: #0f0f0f; --surface: #1b1b1b; --ink: #f5f5f5; --muted: #a0a0a0;
          --line: #2a2a2a; --accent: #3fbf8f; --accent-ink: #0b1a14; --danger: #ff8a80; }
}
```

Spacing on an 8 px grid; radius 12 px for cards and inputs, full pill for chips.

## Patterns

- **List rows:** title, one line of muted detail, value or chevron on the right; no card around each row.
- **Choice chips** for short sets (time slots, services) instead of dropdowns.
- **Bottom sheets** on mobile for secondary choices; dialogs only for destructive confirmation.
- **Empty states:** one sentence and the primary action, never fake data.
- **Status:** color plus a word (never color alone).

## Review checklist

- Can a first-time user tell the main action within 2 seconds?
- Nothing cut off or overflowing at 360–390 px; dark mode contrast ≥ 4.5:1 for text.
- Focus visible, labels on every input, motion respects `prefers-reduced-motion` (see `motion-design`).
- Take screenshots at phone and desktop widths and look at them (a project capture skill, or the `ui-reviewer` agent).
