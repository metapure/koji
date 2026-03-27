---
id: PRESET-007
aliases:
  - PRESET-007
title: Copy engine files into target project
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

During `koji init`, copy the engine files into `<target>/gojira/`:
- `src/lib/*.ts` (all engine modules)
- `src/cli.ts`
- `src/types.ts`
- `package.json`
- `tsconfig.json`
- `completions/` directory

This is the Node.js equivalent of what `vendor.sh` does for the engine sync step. Should also write the `.gojira-engine-version` stamp file with source, commit hash, and sync timestamp.

## Acceptance Criteria
- [ ] All engine files copied to `<target>/gojira/src/lib/`
- [ ] `cli.ts`, `types.ts` copied to `<target>/gojira/src/`
- [ ] `package.json`, `tsconfig.json` copied to `<target>/gojira/`
- [ ] `completions/` directory copied
- [ ] `.gojira-engine-version` stamp written
- [ ] Resolve source files relative to koji install (not cwd)

## Notes

Reuse for a future `koji update` command that replaces `vendor.sh` entirely. Consider extracting the file list into a constant shared between this and the update command.
