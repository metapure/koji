---
id: "K-001"
aliases:
  - "K-001"
  - "preset system"
  - "presets"
term: "preset system"
category: "concept"
domain: "PRESET"
related: []
tags:
  - "knowledge/concept"
  - "domain/PRESET"
created: "2026-03-22"
updated: "2026-03-22"
---

## Definition

A preset is a template pack that configures koji for a specific use case. Each preset defines default statuses, task types, knowledge categories, templates, views, and a guide. The `preset` field in `GojiraConfig` identifies which pack a vault was created from.

Available presets: **tracker** (sprint board, agile workflow), **research** (knowledge capture, progressive understanding), **exam** (spaced repetition, study), **general** (lightweight notes + todos).

## In Codebase

- Preset template packs: `presets/<name>/`
- Config field: `GojiraConfig.preset` in `src/types.ts`
- Phase 2 will add `koji init --preset <name>` to scaffold new vaults

## Related

- Each preset has a `conf.template.ts` with default values
- Templates in `presets/<name>/templates/` use the same frontmatter schema as the engine
- Views in `presets/<name>/views/` use Dataview queries adapted to the preset's statuses
