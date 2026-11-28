---
name: multi-agent-orchestration
description: Decide when and how to split work across subagents or parallel sessions — briefing them, running them in parallel or in stacked branches, and merging their results without duplicate work. Use when a task has several independent parts, needs a broad search or an independent review, when parallel sessions or stacked pull requests are involved, or when asked to orchestrate agents.
---

# Multi-agent orchestration

## When it pays

- Several independent sub-tasks that each need many tool calls (parallel speed).
- A broad search or audit whose raw output you only need summarized (context saving).
- An independent review of your own change (fresh eyes).

Not worth it for one lookup, a small edit, or anything needing the whole conversation's context. Each agent starts cold and costs its own tokens.

## Briefing

A brief must stand alone: goal, repository and branch, files involved, constraints (no push, fictional data, no spending), what "done" looks like, and the exact report format (verdict, findings with file:line, commands run with PASS/FAIL counts).

## Running

- Independent agents in parallel; dependent steps in sequence.
- Agents that edit code work on separate branches or worktrees; never two agents on the same files.
- Background agents for long work; don't poll them.

## Merging results

- Verify an agent's claims before relying on them (rerun its test, open the file).
- When two agents solve the same problem, compare and keep the better solution, even if it is not yours; say so.
- Stacked pull requests: base each on the previous; after fixing a lower branch, merge it down into every branch above and let CI rerun.

## Available specialists

- Built in: `Explore` (broad read-only search), `Plan` (implementation plan), `general-purpose`.
- From plugins, when installed: `feature-dev` (code-explorer, code-architect, code-reviewer), `pr-review-toolkit` (tests, error handling, types, simplification).
- From this studio: `verifier` (runs checks, reports facts only), `ui-reviewer` (screenshots and UI checklist).
