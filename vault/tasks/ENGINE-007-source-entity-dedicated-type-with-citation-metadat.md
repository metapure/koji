---
id: ENGINE-007
aliases:
  - ENGINE-007
title: 'Source entity: dedicated type with citation metadata'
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

Decide on the source entity model and implement it. Two options:

**Option A: Source as a task type.** Sources are just tasks with `type: source` and extra frontmatter fields (`author`, `year`, `url`, `citation`). Reuses all existing task machinery. The research preset already has `source` as a task type. This may be sufficient.

**Option B: Source as a dedicated entity.** Like knowledge entries — separate directory (`vault/sources/`), separate ID scheme (`S-NNN`), dedicated CRUD commands (`koji source new`, `koji source list`). More structure, more code.

Recommendation: **Start with Option A** (already partially works via the research preset). Add a `SourceData` extension interface with optional citation fields. Revisit Option B if sources need capabilities tasks don't have (e.g., multiple entries referencing the same source with different annotations).

## Acceptance Criteria
- [ ] Source entries have optional citation fields: `author`, `year`, `publisher`, `url`
- [ ] `koji task new --type source` populates citation fields from flags or template
- [ ] Source template in research preset updated with citation section
- [ ] `koji list --type source` filters to sources only
- [ ] Sources appear in `koji know dump` with citation info

## Notes

The space program example already has 3 source entries (Rocket Men, Apollo 11 documentary, NASA SP-4206). Use those as the validation case.
