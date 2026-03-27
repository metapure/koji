---
id: "K-002"
aliases:
  - "K-002"
  - "vault structure"
  - "vault layout"
term: "vault structure"
category: "pattern"
domain: "VAULT"
related: []
tags:
  - "knowledge/pattern"
  - "domain/VAULT"
created: "2026-03-22"
updated: "2026-03-22"
---

## Definition

The vault is an Obsidian-compatible directory of markdown files with YAML frontmatter. Every vault follows the same directory convention regardless of preset:

```
vault/
  _templates/    Markdown templates with {{PLACEHOLDER}} variables
  _views/        Dataview-powered dashboard pages
  domains/       One file per domain (bounded context)
  epics/         Large multi-task work items
  tasks/         Individual work items (or notes/questions/etc. in research preset)
  knowledge/     Domain concepts, patterns, flows, rules, decisions
  sprints/       Time-boxed work periods
  standups/      Daily check-in notes
  home.md        Entry point with live Dataview queries
  guide.md       Methodology guide for the preset
  vault-keeper.md  Koji persona definition
```

## In Codebase

- Vault path resolved in `src/lib/config.ts` via `vaultPath()`
- Overridable at runtime via `KOJI_VAULT` env var
- Templates scaffolded by `vendor.sh` (Phase 1) or `koji init` (Phase 2)

## Related

- File naming: `<ID>-<slug>.md` (e.g. `ENGINE-001-extract-engine-files.md`)
- Frontmatter schema defined in `src/types.ts` (TaskData, EpicData, SprintData, KnowledgeData)
