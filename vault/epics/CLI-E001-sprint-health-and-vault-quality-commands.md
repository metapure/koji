---
id: CLI-E001
aliases:
  - CLI-E001
title: Sprint Health and Vault Quality Commands
domain: CLI
status: backlog
created: '2026-03-27'
---

## Overview

Near-term CLI commands that surface vault health and sprint status without requiring the SM-2 or LLM infrastructure.

- **`koji status`** — sprint health dashboard: points done/total, days remaining, blocked items, carry-over risk, velocity trend. The Koji vault-keeper voice distilled into a single command.
- **`koji weak`** (basic version) — domains with zero or few knowledge entries, questions in "captured" for too long, orphan tasks with no epic.

These are standalone improvements that don't depend on Phase 2 or 3. Can be implemented immediately.


## Tasks

```dataview
TABLE status, assignee, sprint, points, title
FROM "tasks"
WHERE parent = this.file.link
SORT status ASC
```
