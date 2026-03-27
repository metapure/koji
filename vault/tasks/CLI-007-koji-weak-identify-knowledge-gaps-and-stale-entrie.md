---
id: CLI-007
aliases:
  - CLI-007
title: 'koji weak: identify knowledge gaps and stale entries'
type: story
status: backlog
domain: CLI
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E002-phase-3-sm-2-sources-and-stats|ENGINE-E002]]'
points: 3
blocked_by: []
tags:
  - domain/CLI
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Implement `koji weak` (full version, Phase 3) — identifies gaps and weaknesses in the vault's knowledge coverage. Builds on the basic version (CLI-013) with SM-2 review data.

**Signals:**
- Domains with zero or few knowledge entries (vs. many tasks)
- Questions unanswered for > N days (still in "captured" status)
- Knowledge entries with low ease factor (< 1.5) — struggling to retain
- Knowledge entries overdue for review by > 2 intervals
- Domains with no recent activity (no entries updated in last 30 days)
- Orphan tasks (no parent epic, no sprint)
- Stale in-progress tasks (> 5 days without status change)

Output is a prioritized list of weaknesses with actionable suggestions.

## Acceptance Criteria
- [ ] Each weakness type identified with count and examples
- [ ] Actionable suggestion per weakness
- [ ] Domain filter: `koji weak PROPULSION`
- [ ] `--ai` produces structured output
- [ ] Graceful with empty vaults or vaults without review data

## Notes

The basic version (CLI-013 under CLI-E001) handles orphan tasks, empty domains, stale questions — things that don't need SM-2 data. This full version adds the review-data-dependent signals. CLI-013 is a prerequisite.
