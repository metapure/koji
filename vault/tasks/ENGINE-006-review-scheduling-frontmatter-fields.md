---
id: ENGINE-006
aliases:
  - ENGINE-006
title: Review scheduling frontmatter fields
type: story
status: backlog
domain: ENGINE
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E002-phase-3-sm-2-sources-and-stats|ENGINE-E002]]'
points: 3
blocked_by: []
tags:
  - domain/ENGINE
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Add optional SM-2 scheduling fields to the frontmatter schema for knowledge entries and research tasks:

```yaml
review_ease: 2.5          # SM-2 ease factor (default 2.5)
review_interval: 0        # days until next review (0 = new/never reviewed)
review_reps: 0            # successful repetition count
review_due: ''            # ISO date of next review (empty = not scheduled)
review_last: ''           # ISO date of last review
```

Update `KnowledgeData` and `TaskData` interfaces in `src/types.ts` with these optional fields. Update `know new` and `task new` to initialize defaults. Update `know sync` and `task sync` to preserve review fields.

## Acceptance Criteria
- [ ] `KnowledgeData` has optional review fields in `src/types.ts`
- [ ] `TaskData` has optional review fields in `src/types.ts`
- [ ] New entries get default values (ease 2.5, interval 0, reps 0)
- [ ] Existing entries without review fields continue to work (backwards compatible)
- [ ] `know sync` and `task sync` preserve review fields

## Notes

These fields are only meaningful for the research preset and knowledge entries in the tracker preset. The tracker's story/bug/chore tasks don't need review scheduling. Consider gating the defaults behind the `preset` config field.
