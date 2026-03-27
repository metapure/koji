---
id: ENGINE-005
aliases:
  - ENGINE-005
title: SM-2 algorithm implementation
type: story
status: backlog
domain: ENGINE
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E002-phase-3-sm-2-sources-and-stats|ENGINE-E002]]'
points: 5
blocked_by: []
tags:
  - domain/ENGINE
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Implement the SM-2 (SuperMemo 2) spaced repetition algorithm as a pure function in `src/lib/sm2.ts`.

Inputs: current ease factor, current interval, repetition count, quality grade (0-5).
Outputs: next ease factor, next interval, next repetition count, next review date.

The algorithm:
- Grade >= 3: successful recall. Interval grows: 1 day -> 6 days -> interval * ease_factor.
- Grade < 3: failed recall. Reset interval to 1, keep repetition count.
- Ease factor adjusts based on quality: EF' = EF + (0.1 - (5-q) * (0.08 + (5-q) * 0.02))
- Minimum ease factor: 1.3.

No side effects — this module just computes the next schedule. Persistence is handled by frontmatter fields (ENGINE-006).

## Acceptance Criteria
- [ ] `src/lib/sm2.ts` exports `computeNextReview(params): ReviewSchedule`
- [ ] Quality grades 0-5 handled correctly
- [ ] Successful recall (q >= 3) increases interval geometrically
- [ ] Failed recall (q < 3) resets interval to 1
- [ ] Ease factor clamped at minimum 1.3
- [ ] Returns next review date as ISO date string
- [ ] Pure function, no I/O

## Notes

SM-2 is well-documented and battle-tested (Anki uses a derivative). Keep the implementation simple and well-commented — it's a good candidate for the first unit test in the repo.
