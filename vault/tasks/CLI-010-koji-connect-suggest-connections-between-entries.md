---
id: CLI-010
aliases:
  - CLI-010
title: 'koji connect: suggest connections between entries'
type: story
status: backlog
domain: CLI
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E003-phase-4-llm-commands|ENGINE-E003]]'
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

Implement `koji connect [ID]` — suggests connections between vault entries using semantic similarity and LLM reasoning.

If given an ID: find the top N most semantically similar entries and use the LLM to explain the connections. Optionally update the `related` field in both entries.

If run without ID: scan the entire vault for unlinked but semantically related entries and suggest connections.

## Acceptance Criteria
- [ ] `koji connect K-001` shows related entries with explanations
- [ ] `koji connect` (no ID) scans for global connection opportunities
- [ ] `--apply` flag updates `related` fields in frontmatter
- [ ] Uses existing semantic search embeddings for similarity
- [ ] LLM provides human-readable connection explanation
- [ ] `--ai` outputs structured suggestions

## Notes

Leverages the existing embedding cache from `search.ts`. The LLM adds explanatory value on top of raw similarity scores.
