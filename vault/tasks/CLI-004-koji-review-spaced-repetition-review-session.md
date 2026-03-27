---
id: CLI-004
aliases:
  - CLI-004
title: 'koji review: spaced repetition review session'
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

Implement `koji review` — an interactive spaced repetition review session. Presents items due for review one at a time, prompts for a recall quality grade (0-5), and updates the SM-2 schedule in the entry's frontmatter.

Flow:
1. Load all knowledge entries (and optionally research tasks) with `review_due <= today`
2. Sort by overdue-ness (most overdue first)
3. For each item: show the term/title, optionally show the body, prompt for grade
4. Run SM-2 algorithm, update frontmatter fields (`review_ease`, `review_interval`, `review_reps`, `review_due`, `review_last`)
5. Print session summary: N reviewed, N correct (grade >= 3), N failed, next session date

Support `--ai` mode: output items as a list with grades as input (for LLM-driven review).

## Acceptance Criteria
- [ ] `koji review` presents due items interactively
- [ ] Prompt accepts grade 0-5 (with description of each grade level)
- [ ] SM-2 schedule updated in frontmatter after each grade
- [ ] Session summary printed at end
- [ ] `koji review --ai` outputs structured format
- [ ] `koji review --domain PROPULSION` filters to domain
- [ ] Graceful handling when no items are due

## Notes

This is the core research preset feature. Keep the interactive UX simple — `readline`, not a TUI. Show the term, ask "How well did you recall this? (0-5):", record, next.
