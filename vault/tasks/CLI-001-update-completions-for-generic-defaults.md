---
id: CLI-001
aliases:
  - CLI-001
title: Update completions for generic defaults
type: chore
status: done
domain: CLI
assignee: orsen
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E001]]'
points: 1
blocked_by: []
tags:
  - domain/CLI
  - status/done
  - type/chore
  - assignee/orsen
created: '2026-03-22'
updated: '2026-03-27'
---

## Description

Replace hardcoded bbank domains (`AUTH CARDS KYC ADMIN PAY INFRA DEVOPS MOBILE`) in `completions/_koji` and `completions/koji.bash` with generic defaults (`GENERAL`). These are completion hints only — actual domains come from config at runtime.

Phase 2 can make completions dynamic by reading from config.

## Acceptance Criteria
- [ ] `completions/_koji` uses generic domain defaults
- [ ] `completions/koji.bash` uses generic domain defaults
- [ ] Completions still function for statuses, types, categories

## Notes
