---
id: CLI-011
aliases:
  - CLI-011
title: 'koji synthesize: produce synthesis entry from multiple notes'
type: story
status: backlog
domain: CLI
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E003-phase-4-llm-commands|ENGINE-E003]]'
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

Implement `koji synthesize <IDs...>` — takes multiple entry IDs and produces a synthesis entry that weaves them into a coherent narrative.

Flow:
1. Load all specified entries (notes, insights, knowledge, sources)
2. Build a prompt with all entry contents as context
3. Ask the LLM to produce a synthesis: a narrative that connects the ideas, identifies themes, and draws conclusions
4. Create a new entry with `type: synthesis` and references to all source entries

Support `--domain` to assign domain. Support `--title` to set the synthesis title. Support `--dry-run` for preview.

## Acceptance Criteria
- [ ] Accepts 2+ entry IDs as positional args
- [ ] Produces a coherent narrative connecting the entries
- [ ] Created as `type: synthesis` with parent references
- [ ] `--domain` and `--title` flags work
- [ ] `--dry-run` previews without writing
- [ ] Source entries linked via `related` field

## Notes

This is the capstone research command — the payoff for having structured entries with frontmatter. The synthesis entry type already exists in the research preset's `taskTypes`.
