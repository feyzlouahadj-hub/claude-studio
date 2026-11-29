---
title: "HTML e-mails that render everywhere"
date: 2026-11-29
type: lesson
tags: [email, ui, security]
---

# HTML e-mails that render everywhere

**Topics:** [[email]] · [[ui]] · [[security]]

## Symptom
The owner wanted designed e-mails with an image, not plain text. A hosted image needs a public server, and modern CSS breaks in Outlook and Gmail.

## Fix (verified)
- **Layout.** Use tables and inline styles only, at most about 560 px wide, light colour scheme. Include a hidden preheader.
- **Image.** Embed it inline as a `cid:` attachment (base64 content plus `content_id` in the provider request), so no hosting is needed. Generate it from an HTML/SVG source with a headless browser at 2×, keep it about 30 KB, and commit the base64 module together with its generator script.
- **Escaping.** Escape every value, accept only `http(s)` links, and reduce phone numbers to digits for `tel:`.
- **Text part.** Always send a plain-text twin as well.
- **Sender name.** A display name (for example the business name) is stripped of control characters, quotes, angle brackets and backslashes, and capped. Then it cannot inject headers. Do this without a control-character regex, which the linter flags.
- **Review.** Render previews to PNG by replacing `cid:` with `data:` URIs, look at them at phone width, then do one real send to your own inbox and check it reached "delivered".

## Avoid
- Remote images, `<style>` blocks, web fonts.
- Interpolating unescaped user text into HTML.
