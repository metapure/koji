---
id: CLI-009
aliases:
  - CLI-009
title: 'koji generate: AI-assisted entry creation from prompt'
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

Implement `koji generate <prompt>` — creates a new vault entry from a natural language prompt, using vault context to make it relevant.

Flow:
1. Parse the prompt and infer entry type (note, question, insight, knowledge concept)
2. Gather relevant vault context via semantic search
3. Ask the LLM to generate frontmatter + body for the entry type
4. Write the entry to the vault (with auto-generated ID and slug)
5. Print the created entry for review

Support `--type` flag to force a specific entry type. Support `--domain` to assign domain. Support `--dry-run` to preview without writing.

## Acceptance Criteria
- [ ] Generates valid frontmatter + body for the inferred entry type
- [ ] Uses vault context for relevance
- [ ] `--type` overrides inferred type
- [ ] `--domain` assigns domain
- [ ] `--dry-run` previews without writing
- [ ] Generated entry passes `koji task sync` / `koji know sync`

## Notes
