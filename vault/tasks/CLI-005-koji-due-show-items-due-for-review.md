---
id: CLI-005
aliases:
  - CLI-005
title: 'koji due: show items due for review'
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

Implement `koji due` — a read-only command that shows what's due for spaced repetition review. Like `koji list` but filtered by review schedule.

Output groups:
- **Overdue** — `review_due < today`
- **Due today** — `review_due == today`
- **Due this week** — `review_due` within next 7 days
- **New (never reviewed)** — `review_reps == 0` or no review fields

Support domain filter: `koji due PROPULSION`, `koji due --domain APOLLO`.

## Acceptance Criteria
- [ ] Shows overdue, today, this week, and new items in separate sections
- [ ] Domain filter works
- [ ] `--ai` mode produces structured output
- [ ] Works with both knowledge entries and research tasks
- [ ] Empty state message when nothing is due

## Notes

Quick command — just reads frontmatter and compares dates. No SM-2 computation needed. Good first command to implement before `koji review` since it validates the review field schema.
