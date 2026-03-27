---
id: PRESET-001
aliases:
  - PRESET-001
title: Create tracker preset template pack
type: story
status: done
domain: PRESET
assignee: orsen
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E001]]'
points: 3
blocked_by: []
tags:
  - domain/PRESET
  - status/done
  - type/story
  - assignee/orsen
created: '2026-03-22'
updated: '2026-03-27'
---

## Description

Create `presets/tracker/` containing: `conf.template.ts` (default tracker config), `templates/` (task, epic, sprint, knowledge), `views/` (board, current-sprint, knowledge-index), `guide.md` (generalized agile guide), and `vault-keeper.md` (Koji persona).

These are the templates used when running `koji init --preset tracker` (Phase 2).

## Acceptance Criteria
- [ ] `presets/tracker/conf.template.ts` with tracker defaults
- [ ] `presets/tracker/templates/` with task, epic, sprint, knowledge templates
- [ ] `presets/tracker/views/` with board, current-sprint, knowledge-index
- [ ] `presets/tracker/guide.md` generalized
- [ ] `presets/tracker/vault-keeper.md` generalized

## Notes
