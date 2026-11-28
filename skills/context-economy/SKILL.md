---
name: context-economy
description: Keep token and credit use low on long or large tasks. Use when a session is getting long, before reading big files or logs, before deciding whether to spawn subagents, when the user mentions tokens, credits, cost or context, or when work will span many steps.
---

# Context economy

Context is the scarcest resource in a long session: everything read stays in it, and every turn re-sends it.

## Reading

- Search first (`grep -rn`, Glob), then read only the matching line range. Never read a generated, minified, lock or snapshot file.
- For logs and test output, keep the signal: `grep -E "^not ok|^# (pass|fail)|Error"`, `tail -n 30`, counts. Write full logs to a file and read slices only when needed.
- Don't re-read a file you just edited; the edit tool fails if it didn't apply.

## Doing

- Batch independent tool calls in one message.
- Long commands (builds, suites) run in the background; wait for their completion notice instead of polling with sleep loops.
- Prefer one script that prints a summary over many small exploratory commands.

## Delegating

- Spawn a subagent when the work is broad (many files or many independent sub-tasks) or produces a large output you only need the conclusion of. Each subagent starts cold, so give it a self-contained brief.
- Don't spawn for a single lookup or anything you could answer with two searches.
- Ask subagents for short, structured reports (findings, file:line, verdict), not transcripts.

## Remembering

- Decisions and verified lessons go to the knowledge base (`lessons-learned` skill), not into long chat recaps.
- When the conversation is long, summarize the current state (branch, what passed, what's next) in a few lines before starting a new phase.

## Models and effort

- Default effort is fine for routine edits. Reserve high effort and multi-agent reviews for risky changes (security, data migrations, money).
