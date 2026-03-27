---
id: ENGINE-E002
aliases:
  - ENGINE-E002
title: 'Phase 3: SM-2, Sources, and Stats'
domain: ENGINE
status: backlog
created: '2026-03-27'
---

## Overview

Add spaced repetition (SM-2 algorithm), a first-class source entity, and stats/analytics commands. This is the phase that turns koji from a task tracker into a learning tool — particularly for the research preset.

Key capabilities:
- **SM-2 scheduling** — each knowledge entry and research note gets review intervals based on recall quality
- **Source entity** — books, papers, documentaries tracked as a dedicated type with citation metadata
- **`koji review`** — present items due for review, record recall quality, update schedule
- **`koji due`** — show what's due today/this week
- **`koji stats`** — velocity, completion rates, knowledge coverage, review stats
- **`koji weak`** — identify gaps: domains with few entries, unanswered questions, stale knowledge

Depends on Phase 2 (PRESET-E001) for the init system, but the engine work can begin independently.


## Tasks

```dataview
TABLE status, assignee, sprint, points, title
FROM "tasks"
WHERE parent = this.file.link
SORT status ASC
```
