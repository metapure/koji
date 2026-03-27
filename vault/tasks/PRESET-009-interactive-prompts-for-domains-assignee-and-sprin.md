---
id: PRESET-009
aliases:
  - PRESET-009
title: 'Interactive prompts for domains, assignee, and sprint'
type: story
status: backlog
domain: PRESET
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 5
blocked_by: []
tags:
  - domain/PRESET
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

When `koji init` is run without `--domains` / `--assignee` / `--sprint` flags, prompt the user interactively:

1. **Domains** — "Enter domain names (comma-separated, e.g. AUTH,CARDS,PAY):" — validate uppercase, parse into array. Default: `['GENERAL']`.
2. **Assignee alias** — "Your name/alias for task assignment:" — free text. Default: empty.
3. **Sprint ID** — "Current sprint ID (e.g. 2026-W14, or leave blank):" — validate ISO week format if provided. Default: empty.

Use Node.js `readline` (no external deps). Respect `--ai` or `CI=1` env — skip prompts and use defaults in non-interactive environments.

## Acceptance Criteria
- [ ] Three prompts in sequence when flags not provided
- [ ] Each prompt has a sensible default shown in brackets
- [ ] Domain input parsed, uppercased, validated
- [ ] Sprint ID validated against `YYYY-WNN` format (or empty)
- [ ] Non-interactive mode (CI, --ai, piped stdin) skips prompts, uses defaults
- [ ] Prompts skipped for any value provided via flags

## Notes

Keep it simple — three questions, no fancy TUI. `readline/promises` is built into Node 22. No need for inquirer or similar.
