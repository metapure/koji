---
id: CLI-012
aliases:
  - CLI-012
title: 'koji status: sprint health dashboard'
type: story
status: backlog
domain: CLI
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[CLI-E001-sprint-health-and-vault-quality-commands|CLI-E001]]'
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

Implement `koji status` — the sprint health command that vault-keeper.md describes. One command, one read of the board.

Output (in Koji's voice when not `--ai`):

```
Sprint 2026-W13 — "Extract koji into standalone repo"
12/28 points done (43%) | 4 days remaining | 2 blocked

  In progress:  3 tasks (ENGINE-003, PRESET-001, DOCS-003)
  Blocked:      2 tasks (CLI-001 blocked by ENGINE-002, VAULT-001 blocked by ENGINE-001)
  At risk:      DOCS-003 (5 pts, unstarted, 4 days left)

Velocity (last 3): 28, —, — (not enough data)
```

Data points:
- Points done / total, percentage
- Days remaining (from sprint end date)
- Blocked items count + what blocks them
- At-risk items: large unstarted tasks with little time remaining
- Velocity trend from closed sprints (if available)
- WIP count per assignee

## Acceptance Criteria
- [ ] Shows points done/total and percentage
- [ ] Shows days remaining (computed from sprint end date)
- [ ] Lists blocked items with their blockers
- [ ] Identifies at-risk items (unstarted, large, late in sprint)
- [ ] Shows velocity from previous sprints (if data exists)
- [ ] `--ai` produces structured markdown output
- [ ] Graceful when sprint has no end date or no closed sprints exist

## Notes

This is the first "Koji speaks" command — the data the vault-keeper persona would use to answer "how's the sprint going?" In `--ai` mode it's just data. Without `--ai`, consider adding a one-line editorial from the vault-keeper voice.
