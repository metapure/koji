---
id: CLI-003
aliases:
  - CLI-003
title: Add init command routing and help text to cli.ts
type: story
status: backlog
domain: CLI
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 2
blocked_by: []
tags:
  - domain/CLI
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Wire up the `init` command in `src/cli.ts`:
- Add `init` to the `commands` map (calls `init` from `src/lib/init.ts`)
- Add `i` as an alias in `CMD_ALIASES`
- Add `INIT_HELP` string with usage, flags, and examples
- Add `init` to the main `HELP` string's command list
- Skip `autoUpgrade()` for the `init` command (same as `upgrade`)

## Acceptance Criteria
- [ ] `koji init --preset tracker` routes to the init function
- [ ] `koji i --preset tracker` works via alias
- [ ] `koji init --help` shows init-specific help
- [ ] `koji --help` lists `init` in the command table
- [ ] `autoUpgrade()` skipped for init command

## Notes

The `init` command is unique in that it doesn't need a vault to exist — it creates one. Make sure config loading doesn't fail when there's no `gojira.conf.ts` in the current project.
