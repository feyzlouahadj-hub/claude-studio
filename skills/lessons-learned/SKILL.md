---
name: lessons-learned
description: Record or look up verified lessons in the personal knowledge base, an Obsidian vault of Markdown notes (~/.claude/knowledge). Use after solving a non-obvious bug, environment trap or design mistake with a verified fix; before starting work that resembles a past problem; or when the user says to remember, note or capitalize on something.
---

# Lessons learned (Obsidian vault)

The knowledge base is `~/.claude/knowledge/` (source of truth: the `claude-studio` repository, `knowledge/`). It is a plain Obsidian vault: Markdown notes with YAML front matter and `[[wikilinks]]`. Read and write the files directly; no Obsidian plugin or server is needed.

## Look up

1. Read `INDEX.md` (home page: lessons and topics).
2. Open only the notes or `topics/<tag>.md` pages that match the task (stack, area, symptom).

## Record

Add a note only when **all** are true: the problem was non-obvious, the root cause is understood, and the fix was verified (test, reproduction or measurement).

1. Create `knowledge/lessons/<kebab-title>.md`, in English:
   ```markdown
   ---
   title: "<short title>"
   date: <YYYY-MM-DD>
   type: lesson
   tags: [<stack>, <area>]
   ---

   # <short title>

   **Topics:** [[<tag>]] · [[<tag>]]

   ## Symptom
   <what was observed, exact error if any>

   ## Cause
   <root cause>

   ## Fix (verified)
   <what worked, and how it was verified>

   ## Avoid
   <the rule to follow next time>
   ```
2. For each tag, add `- [[<note-file-name>]]` to `knowledge/topics/<tag>.md` (create the topic page if missing, same format as the others).
3. Add one line under **Lessons** in `INDEX.md`: `- [[<note-file-name>|<title>]] — <tags>`.
4. Project-specific lessons go to that project's own repository (e.g. its `docs/`): the studio repository is public. Never record secrets, tokens, personal or customer data, prices, business decisions or private repository names here.

## Persisting

Files in `~/.claude` disappear with a cloud container. To keep a note, commit it to the `claude-studio` repository (branch, pull request) when that repository is available in the session; otherwise tell the user the note is local only.
