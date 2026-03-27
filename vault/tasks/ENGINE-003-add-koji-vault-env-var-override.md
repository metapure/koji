---
id: ENGINE-003
aliases:
  - ENGINE-003
title: Add KOJI_VAULT env var override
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

In `src/lib/config.ts`, add `KOJI_VAULT` env var override for the vault path. When set, `path.resolve(process.env.KOJI_VAULT)` is used instead of `path.join(ROOT, conf.vaultDir)`.

This enables running koji against any vault without swapping configs:
```bash
KOJI_VAULT=examples/space-program/vault koji know dump --ai
```

## Acceptance Criteria
- [ ] `KOJI_VAULT` env var overrides vault path when set
- [ ] Falls back to config-based path when not set
- [ ] Space program example works via `KOJI_VAULT`

## Notes
