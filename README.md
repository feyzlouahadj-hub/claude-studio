# claude-studio

Personal Claude Code setup: global instructions, custom skills, subagents and a knowledge base of verified lessons. Public on purpose: it contains instructions only, no secrets, no project code, no business data.

## Install

```bash
git clone https://github.com/<owner>/claude-studio && bash claude-studio/install.sh
```

Installs into `~/.claude` (or `$CLAUDE_HOME`). Everything it would overwrite is first archived in `~/.claude/backups/studio-<date>.tar.gz`. Other skills, settings, plugins and projects are never touched. An existing personal `CLAUDE.md` is kept and imports `STUDIO.md` instead. `--dry-run` shows what would change.

Cloud sessions: the environment's setup script clones this repository and runs `install.sh` at every session start.

## Contents

| Path | Role |
|---|---|
| `CLAUDE.md` | Global working rules: French, verify before claiming, small PRs, no spending without approval, project independence, token economy, clean UI direction |
| `skills/` | 12 skills for gaps not covered by official plugins (below) |
| `agents/verifier.md` | Runs a project's checks and reports facts only |
| `agents/ui-reviewer.md` | Screenshots in phone/desktop, light/dark, and a UI review |
| `knowledge/` | **Obsidian vault** of verified lessons: one note per lesson (`lessons/`), topic pages (`topics/`), home page `INDEX.md`; project notes stay in each project's repository |
| `scripts/validate.mjs` | Checks skills and agents (front matter, trigger descriptions, size, private-data patterns) |

## Coverage of the 25 target skills

| # | Skill | Provided by |
|---|---|---|
| 1 | Web Development | `frontend-design` plugin + built-in tools |
| 2 | SaaS Architecture | `saas-architecture` (here) + Engineering plugin (`architecture`, `system-design`) |
| 3 | Roblox Development | `roblox-dev` plugin (community) |
| 4 | Shopify Development | `shopify-ai-toolkit` plugin (Shopify) |
| 5 | UI/UX Design | `clean-product-ui` (here) + Design plugin |
| 6 | Security | Security Guidance plugin + built-in `/security-review` |
| 7 | Database Engineering | `database-engineering` (here) |
| 8 | DevOps | `devops` (here) + Engineering `deploy-checklist` |
| 9 | Debugging | Engineering `debug` |
| 10 | Automated Testing | `automated-testing` (here) + Engineering `testing-strategy` |
| 11 | Performance Optimization | `performance-optimization` (here) |
| 12 | AI Engineering | built-in `claude-api` skill |
| 13 | Continuous Improvement | `lessons-learned` (here) + knowledge base |
| 14 | Frontend Design | `frontend-design` plugin (Anthropic) |
| 15 | Motion Design | `motion-design` (here) |
| 16 | Code Review | built-in `/code-review` + `pr-review-toolkit` plugin |
| 17 | Browser Testing | `browser-testing` (here) + `ui-reviewer` agent |
| 18 | Technical Documentation | Engineering `documentation` |
| 19 | Product Management | Product Management plugin |
| 20 | Business Analysis | `business-analysis` (here) + Product Management |
| 21 | Accessibility | Design `accessibility-review` |
| 22 | Token Optimization | `context-economy` (here) + `CLAUDE.md` rules |
| 23 | Multi-Agent Orchestration | `multi-agent-orchestration` (here) + `feature-dev` plugin |
| 24 | Context Management | `context-economy` (here) |
| 25 | Refactoring | built-in `/simplify` + `pr-review-toolkit` code-simplifier |

## Browse the memory in Obsidian

1. Install Obsidian (free) on your computer and clone this repository.
2. Obsidian → *Open folder as vault* → choose `claude-studio/knowledge`.
3. Open `INDEX.md`; the graph view (Ctrl/Cmd+G) shows lessons linked by topic.

Claude reads and writes the same files; pull the repository to see new notes.

The vault is installed in `~/.claude/knowledge`, outside your projects. In cloud sessions (auto permission mode) Claude reads it without prompting (verified). In an interactive session Claude asks once before reading it; approve it for the session, or add `~/.claude/knowledge` to your allowed directories yourself if you want no prompt. The installer never changes permission settings.

## Maintaining

- Add a skill only for a real gap; keep descriptions specific (when to use) and SKILL.md under 200 lines.
- Run `node scripts/validate.mjs` before committing.
- Add lessons with the `lessons-learned` skill; never secrets, personal data, prices or private repository names.
