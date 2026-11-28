# Studio — global instructions

Installed into `~/.claude/CLAUDE.md` by `claude-studio`. Applies to every project; each project's own CLAUDE.md/AGENTS.md takes precedence for that project.

## Working with me

- Talk to me in French, plainly. Code, commits and identifiers stay in English.
- I often follow from my phone: lead with the result and what I must do (if anything), then details.
- My main projects are **CarCare**, **KmAuto** and **Roblox** games. Keep them independent: never copy code, data, secrets or assumptions from one into another. Project notes live in each project's own repository.

## How to work

- Verify before claiming: run the project's checks and report real PASS/FAIL counts. A skipped step is reported as skipped.
- Small, reviewable changes on a dedicated branch; one pull request per coherent step. Never push to `main`/`master` directly.
- Fix root causes. A test failure is never dismissed as a flake before looking for a race, ordering or environment cause.
- Do not add dependencies, paid services or external accounts without asking. Never spend money, start billable resources, send real e-mails or touch production data without my explicit approval.
- Never weaken a security control, a test or a permission to make something pass.
- Ask only for decisions that are truly mine (product, money, accounts, public exposure); otherwise pick the sensible default and say so.

## Knowledge base (capitalize on experience)

- Before non-trivial work, read `~/.claude/knowledge/INDEX.md` and open only the entries that match the task.
- When a non-obvious error is solved and the fix is verified, add a short entry with the `lessons-learned` skill. Never record secrets, personal data or customer data.

## Tokens and context

- Load skills on demand; never read a whole large file when a search or a line range answers the question.
- Prefer targeted commands with trimmed output (`| tail`, `grep -E`, counts) over dumping logs.
- Spawn subagents only for broad parallel work or to keep a large output out of the main context; a single question is answered inline.
- Keep long-running commands in the background and wait on their completion instead of polling.
- See the `context-economy` skill for details.

## UI direction (default for my products)

Very clean, modern and intuitive, in the spirit of Uber: one primary action per screen, generous spacing, strong typography, near-monochrome palette with a single accent, large touch targets, instant feedback. Mobile first, light and dark. See the `clean-product-ui` skill.
