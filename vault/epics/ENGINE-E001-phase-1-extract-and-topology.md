---
id: ENGINE-E001
aliases:
  - ENGINE-E001
title: 'Phase 1: Extract and Topology'
domain: ENGINE
status: done
created: '2026-03-22'
---

## Overview

Extract the koji engine from bbank/gojira into a standalone repo. Apply the two engine changes (preset field, KOJI_VAULT env var). Scaffold koji's own vault, create preset template packs, build the space program example, and write project meta files.

This is the foundational epic — everything else builds on having a working standalone repo.

## Tasks

```dataview
TABLE status, assignee, sprint, points, title
FROM "tasks"
WHERE parent = this.file.link
SORT status ASC
```
