---
id: ENGINE-001
aliases:
  - ENGINE-001
title: Extract engine files from bbank
type: chore
status: done
domain: ENGINE
assignee: orsen
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E001]]'
points: 2
blocked_by: []
tags:
  - domain/ENGINE
  - status/done
  - type/chore
  - assignee/orsen
created: '2026-03-22'
updated: '2026-03-27'
---

## Description

Copy all 14 engine modules from `bbank/gojira/src/lib/`, plus `cli.ts`, `package.json`, and `tsconfig.json` into the new standalone koji repo. These files are already fully decoupled — zero bbank coupling in the engine layer.

## Acceptance Criteria
- [ ] All 14 `src/lib/*.ts` files copied
- [ ] `src/cli.ts` copied
- [ ] `package.json` and `tsconfig.json` copied
- [ ] `npm run build` succeeds

## Notes

Pure mechanical copy. The engine has no bbank-specific references.
