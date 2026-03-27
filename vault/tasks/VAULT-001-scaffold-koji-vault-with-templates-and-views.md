---
id: VAULT-001
aliases:
  - VAULT-001
title: Scaffold koji vault with templates and views
type: story
status: done
domain: VAULT
assignee: orsen
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E001]]'
points: 3
blocked_by: []
tags:
  - domain/VAULT
  - status/done
  - type/story
  - assignee/orsen
created: '2026-03-22'
updated: '2026-03-27'
---

## Description

Create koji's own vault structure for dogfooding. Copy generic templates (`_templates/`) and views (`_views/`) from bbank. Write koji-specific `home.md`. Generalize `guide.md` and `vault-keeper.md` — remove bbank domain references, team names, project-specific paths. Keep all methodology content and Koji persona intact.

## Acceptance Criteria
- [ ] `vault/_templates/` has task, epic, sprint, knowledge, daily, retro templates
- [ ] `vault/_views/` has board.md and knowledge-index.md
- [ ] `vault/home.md` references koji, not bbank
- [ ] `vault/guide.md` is generic — no bbank domains or team names
- [ ] `vault/vault-keeper.md` persona intact, no bbank specifics

## Notes
