---
id: CLI-008
aliases:
  - CLI-008
title: 'koji explain: LLM-powered concept explanation from vault context'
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

Implement `koji explain <ID or term>` — uses the LLM to explain a knowledge concept or entry, enriched with vault context.

Flow:
1. Resolve the target entry (by ID or term search)
2. Gather related entries (from `related` field + semantic similarity)
3. Build a prompt: "Explain [term] in the context of this project. Related concepts: [...]"
4. Send to LLM provider
5. Output the explanation (or optionally append to the entry's body)

Support `--append` flag to write the explanation into the entry's body under a `## AI Explanation` section.

## Acceptance Criteria
- [ ] Resolves entry by ID or term
- [ ] Gathers related context from vault
- [ ] Produces clear explanation via LLM
- [ ] `--append` writes explanation into entry
- [ ] `--ai` outputs raw explanation text
- [ ] Works with knowledge entries and research notes

## Notes
