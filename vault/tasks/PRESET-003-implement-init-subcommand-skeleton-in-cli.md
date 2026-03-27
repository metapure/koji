---
id: PRESET-003
aliases:
  - PRESET-003
title: Implement init subcommand skeleton in CLI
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

Create `src/lib/init.ts` with the `init` function that will be the entry point for `koji init`. This is the orchestrator — it calls the preset loader, scaffolder, config generator, and engine copier in sequence.

The skeleton should:
- Parse `--preset` flag (required, one of: tracker, research, exam, general)
- Parse optional `--dir` flag (defaults to current directory)
- Validate the target directory (must exist, must not already have `gojira/`)
- Call stubs for each scaffolding step (to be implemented in child tasks)
- Print a summary of what was created

## Acceptance Criteria
- [ ] `src/lib/init.ts` exists with exported `init(args: string[])` function
- [ ] `--preset` flag is parsed and validated against known presets
- [ ] `--dir` defaults to cwd
- [ ] Error if `gojira/` already exists in target (with `--force` override)
- [ ] Calls scaffolding steps in order (even if stubs)
- [ ] Prints summary on completion

## Notes

This is the spine that all other Phase 2 tasks hang off. Wire it up in `cli.ts` via CLI-003.
