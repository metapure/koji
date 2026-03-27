---
id: PRESET-004
aliases:
  - PRESET-004
title: 'Preset loader: read template pack from presets/ directory'
type: story
status: backlog
domain: PRESET
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 3
blocked_by: []
tags:
  - domain/PRESET
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Implement a `loadPreset(name: string)` function that reads a preset template pack from `presets/<name>/`. Returns a structured object containing:
- `conf`: parsed `conf.template.ts` defaults (statuses, taskTypes, knowledgeCategories)
- `templates`: map of template filename to content (e.g. `task.md`, `epic.md`)
- `views`: map of view filename to content (e.g. `board.md`, `dashboard.md`)
- `guide`: guide.md content
- `vaultKeeper`: vault-keeper.md content (if exists, tracker-only)

Should resolve the presets directory relative to koji's install location (not cwd), so it works from vendored installs too.

## Acceptance Criteria
- [ ] `loadPreset('tracker')` returns all tracker templates, views, guide, vault-keeper
- [ ] `loadPreset('research')` returns all research templates, views, guide
- [ ] Throws clear error for unknown preset name
- [ ] Throws clear error if preset directory is missing/corrupt
- [ ] Resolves presets dir relative to koji install, not cwd

## Notes

The preset loader doesn't do any file writing — it just reads and returns. The scaffolder (PRESET-005) uses the loaded preset to write files.
