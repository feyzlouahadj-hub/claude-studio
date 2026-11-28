---
name: lessons-learned
description: Record or look up verified lessons in the personal knowledge base (~/.claude/knowledge). Use after solving a non-obvious bug, environment trap or design mistake with a verified fix; before starting work that resembles a past problem; or when the user says to remember, note or capitalize on something.
---

# Lessons learned

The knowledge base is `~/.claude/knowledge/` (source of truth: the `claude-studio` repository, `knowledge/`).

## Look up

1. Read `INDEX.md` (one line per entry, with tags).
2. Open only the entries whose tags match the task (stack, project, symptom).

## Record

Add an entry only when **all** are true: the problem was non-obvious, the root cause is understood, and the fix was verified (test, reproduction or measurement).

1. General lessons go to `knowledge/lessons.md`. Project-specific lessons go to that project's own repository (e.g. its `docs/`), because the studio repository is public.
2. Format, in English, at most ~8 lines:
   ```markdown
   ### <short title> — <YYYY-MM-DD>
   Tags: <stack>, <area>, <project or general>
   Symptom: <what was observed, exact error if any>
   Cause: <root cause>
   Fix: <what worked, and how it was verified>
   Avoid: <the rule to follow next time>
   ```
3. Add one line to `INDEX.md`: `- <title> — <tags> — <file>#<anchor>`.
4. Never record secrets, tokens, personal or customer data, prices, business decisions or private repository names in the studio: it is public.

## Persisting

Files in `~/.claude` disappear with a cloud container. To keep an entry, commit it to the `claude-studio` repository (branch, pull request) when that repository is available in the session; otherwise tell the user the entry is local only.
