---
id: ENGINE-002
aliases:
  - ENGINE-002
title: Add preset field to GojiraConfig
type: story
status: done
domain: ENGINE
assignee: orsen
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E001]]'
points: 1
blocked_by: []
tags:
  - domain/ENGINE
  - status/done
  - type/story
  - assignee/orsen
created: '2026-03-22'
updated: '2026-03-27'
---

## Description

Add optional `preset` field to the `GojiraConfig` interface in `src/types.ts`. Union type: `'tracker' | 'research' | 'exam' | 'general'`. No runtime behavior change — informational for Phase 1 so configs are forward-compatible.

## Acceptance Criteria
- [ ] `preset` field added as optional to `GojiraConfig`
- [ ] Type is `'tracker' | 'research' | 'exam' | 'general'`
- [ ] Build passes

## Notes

Phase 2 will use this field in `koji init` to select template packs.
