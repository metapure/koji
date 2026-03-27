---
id: DOCS-003
aliases:
  - DOCS-003
title: Create space program example vault
type: story
status: done
domain: DOCS
assignee: orsen
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E001]]'
points: 5
blocked_by: []
tags:
  - domain/DOCS
  - status/done
  - type/story
  - assignee/orsen
created: '2026-03-22'
updated: '2026-03-27'
---

## Description

Create `examples/space-program/` with a research-preset config and pre-populated vault containing ~10-15 entries. Domains: MERCURY, GEMINI, APOLLO, SHUTTLE, PROPULSION, COLD-WAR. Seed notes (Saturn V, F-1 specs, Apollo 11), questions (combustion instability, cold war politics), insights (RS-25 reusability, staging principle), sources (books/documentaries), and knowledge concepts (staging, escape velocity, specific impulse).

Serves as both a demo and future test fixture.

## Acceptance Criteria
- [ ] `examples/space-program/gojira.conf.ts` with research config
- [ ] 6 domain files
- [ ] ~10-15 seeded vault entries across types
- [ ] Knowledge entries for key concepts
- [ ] `KOJI_VAULT=examples/space-program/vault koji know dump --ai` works

## Notes
