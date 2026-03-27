---
id: DOCS-005
aliases:
  - DOCS-005
title: Update README and CLAUDE.md with koji init documentation
type: story
status: backlog
domain: DOCS
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 2
blocked_by: []
tags:
  - domain/DOCS
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Update `README.md` and `CLAUDE.md` to document `koji init`:
- Add `koji init --preset tracker` to the Quick Start section
- Document all flags (`--preset`, `--domains`, `--assignee`, `--sprint`, `--dir`, `--force`)
- Add examples for both interactive and non-interactive usage
- Update the "Vendoring" section to explain the relationship between `koji init` (first-time) and `vendor.sh` (engine updates)
- Update CLAUDE.md project structure section if new files were added

## Acceptance Criteria
- [ ] README Quick Start includes `koji init` flow
- [ ] All flags documented with examples
- [ ] Vendoring section updated
- [ ] CLAUDE.md reflects any new files

## Notes

Do this last, after all other Phase 2 tasks are done, so the docs reflect the final implementation.
