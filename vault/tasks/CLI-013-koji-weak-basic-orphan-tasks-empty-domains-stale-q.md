---
id: CLI-013
aliases:
  - CLI-013
title: 'koji weak (basic): orphan tasks, empty domains, stale questions'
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

Implement `koji weak` (basic version) — identifies vault quality issues that don't require SM-2 review data.

**Signals (no SM-2 needed):**
- Domains with zero knowledge entries (configured in config but no entries)
- Orphan tasks: tasks with no parent epic and no sprint
- Ungroomed backlog: tasks with 0 points or empty description
- Stale in-progress: tasks in `in-progress` for > 3 days (based on `updated` date)
- Unanswered questions: entries with `type: question` still in `captured` or `backlog` for > 7 days
- Empty domains: domains in config with zero tasks

Output is a prioritized list grouped by signal type, with counts and example IDs.

## Acceptance Criteria
- [ ] Each signal type reported with count and up to 3 example IDs
- [ ] Domain filter: `koji weak ENGINE`
- [ ] `--ai` produces structured output
- [ ] Graceful with empty vaults (reports "vault is clean" or similar)
- [ ] Doesn't require SM-2 fields (works on any vault)

## Notes

This is the prerequisite for the full `koji weak` (CLI-007) which adds SM-2-dependent signals. This basic version works with any preset, not just research.
