---
id: CLI-006
aliases:
  - CLI-006
title: 'koji stats: velocity, completion rates, knowledge coverage'
type: story
status: backlog
domain: CLI
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E002-phase-3-sm-2-sources-and-stats|ENGINE-E002]]'
points: 5
blocked_by: []
tags:
  - domain/CLI
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Implement `koji stats` — vault analytics dashboard. Shows different metrics depending on preset:

**Tracker preset:**
- Sprint velocity: points completed per sprint (last 3-5 sprints)
- Velocity trend: stable / climbing / declining
- Completion rate: tasks done vs. committed per sprint
- Carry-over rate: tasks carried over per sprint
- Domain distribution: tasks per domain
- Ungroomed count: backlog items with 0 points or no description

**Research preset:**
- Entry count by type (notes, questions, insights, sources)
- Status distribution (captured / processing / understood / connected)
- Domain coverage: entries per domain
- Knowledge coverage: knowledge entries per domain
- Unanswered questions: questions still in "captured"
- Review stats: items reviewed this week, average ease factor, retention rate

**Both presets:**
- Total entries, knowledge entries, epics
- Most active domain

## Acceptance Criteria
- [ ] `koji stats` outputs preset-appropriate metrics
- [ ] Tracker: velocity across last N sprints
- [ ] Research: entry distribution by type and status
- [ ] Domain coverage shown for both presets
- [ ] `--ai` produces structured output
- [ ] Works with empty/new vaults without errors

## Notes

This is the quantitative complement to `koji status` (which is qualitative/narrative). Both are valuable but serve different purposes.
