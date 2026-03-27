---
id: ENGINE-004
aliases:
  - ENGINE-004
title: Config validation at load time
type: story
status: backlog
domain: ENGINE
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 3
blocked_by: []
tags:
  - domain/ENGINE
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Add a `validateConfig(config: GojiraConfig)` function in `src/lib/config.ts` that runs at load time and provides clear error messages for invalid configs:

**Required fields:** `vaultDir`, `domains` (non-empty array), `statuses` (non-empty array), `taskTypes` (non-empty array).

**Validation rules:**
- `domains` must be uppercase strings matching `/^[A-Z][A-Z0-9_-]*$/`
- `statuses` must be non-empty, lowercase, no duplicates
- `taskTypes` must be non-empty, lowercase, no duplicates
- `currentSprint` if non-empty must match `YYYY-WNN` format
- `preset` if present must be one of the known preset names
- `vaultDir` must be a non-empty string

On failure, print a human-readable error and exit — don't let the user hit a confusing downstream error.

## Acceptance Criteria
- [ ] `validateConfig()` called in `getConfig()` on first load
- [ ] Missing required fields produce clear error: "gojira.conf.ts: missing required field 'domains'"
- [ ] Invalid domain format detected: "gojira.conf.ts: invalid domain 'foo' — must be uppercase"
- [ ] Duplicate statuses/types detected
- [ ] Invalid sprint format detected
- [ ] Valid configs pass silently (no performance impact on happy path)

## Notes

This catches the "why is koji throwing a weird error" class of issues at the source. Especially valuable for new users scaffolding their first config.
