---
id: PRESET-010
aliases:
  - PRESET-010
title: 'Flag passthrough: --domains, --assignee, --sprint for non-interactive mode'
type: story
status: backlog
domain: PRESET
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 2
blocked_by: []
tags:
  - domain/PRESET
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Support fully non-interactive `koji init` via flags:

```bash
koji init --preset tracker --domains ENGINE,CLI,VAULT --assignee orsen --sprint 2026-W14
```

Flags:
- `--preset` (required) — preset name
- `--domains` — comma-separated domain list
- `--assignee` — assignee alias
- `--sprint` — current sprint ID
- `--dir` — target directory (default: cwd)
- `--force` — overwrite existing `gojira/` directory

When all three config flags are provided, skip interactive prompts entirely. When some are provided, only prompt for the missing ones.

## Acceptance Criteria
- [ ] `--domains` parsed as comma-separated, uppercased
- [ ] `--assignee` passed through to config generation
- [ ] `--sprint` validated and passed through
- [ ] `--force` allows overwriting existing `gojira/`
- [ ] Partial flags + interactive prompts work together (prompt only for missing)
- [ ] `koji init --help` shows all flags with examples

## Notes

This enables scripting: `koji init --preset tracker --domains AUTH,CARDS,PAY --assignee mark --sprint 2026-W14` should be fully silent except for the summary.
