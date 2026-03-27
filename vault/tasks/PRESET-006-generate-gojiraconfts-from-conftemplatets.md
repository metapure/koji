---
id: PRESET-006
aliases:
  - PRESET-006
title: Generate gojira.conf.ts from conf.template.ts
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

Generate `<target>/gojira/src/gojira.conf.ts` from the preset's `conf.template.ts` by substituting user-provided values:
- `domains` — from `--domains` flag or interactive prompt
- `assigneeAlias` — from `--assignee` flag or interactive prompt
- `currentSprint` — from `--sprint` flag or interactive prompt (can be empty)
- `preset` — from the selected preset name

The generated file should be valid TypeScript with the correct import and export.

## Acceptance Criteria
- [ ] Generated config has correct `preset` value
- [ ] `domains` array populated from user input
- [ ] `assigneeAlias` populated from user input
- [ ] `currentSprint` populated (or empty string if skipped)
- [ ] Statuses and taskTypes come from preset defaults (not user-configurable at init time)
- [ ] Generated file compiles without errors

## Notes

Don't template with string replacement — build the config object programmatically and serialize to TypeScript source. This avoids escaping issues and ensures valid output.
