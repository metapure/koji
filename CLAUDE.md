# CLAUDE.md

Guidance for AI agents working in the koji repository.

## Project Overview

Koji is an Obsidian-powered CLI for task tracking and knowledge management. Markdown files with YAML frontmatter, Dataview queries, and a Node.js CLI for all mutations. Requires Node.js >= 22.

## Project Structure

```
koji/
  src/
    cli.ts              CLI entry point — command routing, aliases, help strings
    types.ts            Core interfaces: GojiraConfig, TaskData, EpicData, SprintData, KnowledgeData
    gojira.conf.ts      koji's own config (tracker preset, ENGINE/CLI/VAULT/DOCS/PRESET domains)
    lib/                Engine modules (17 files):
      config.ts           Config loading, vault path resolution, KOJI_VAULT env var
      task.ts             Task CRUD (new, move, assign, show, edit, sync)
      epic.ts             Epic CRUD (new, list, show, assign, close)
      sprint.ts           Sprint management (new, close, carry-over)
      knowledge.ts        Knowledge base (new, list, show, edit, dump, sync)
      list.ts             List/board rendering with smart filters
      search.ts           Hybrid text (MiniSearch) + semantic (HuggingFace) search
      id.ts               ID generation and normalization (DOMAIN-NNN, DOMAIN-ENNN, K-NNN)
      frontmatter.ts      Gray-matter read/write, wikilink helpers
      format.ts           CLI table formatting, progress bars, slugify
      color.ts            ANSI color helpers and status/type color maps
      ai-mode.ts          AI mode flag (plain output, no colors)
      domain.ts           Domain CRUD, auto-rebuild, source hash
      migrate.ts          One-time vault migration utility
      way.ts              Wayfinding: map (epic) of sprintless decision tickets, frontier
      tags.ts             Derived tag namespaces; hand-applied tags carried through
      lock.ts             Directory lock making id allocation + write atomic
  test/                 node:test suites over dist/ (npm test)
  vault/                koji's own task vault (dogfooding)
  presets/
    tracker/            Sprint board preset (statuses: backlog→done, types: story/bug/chore)
    research/           Research preset (statuses: captured→connected, types: note/question/insight/source/synthesis/timeline)
  examples/
    space-program/      Pre-populated research vault (~15 entries, 5 knowledge concepts)
  completions/          Shell completions (_koji for zsh, koji.bash for bash)
  vendor.sh             Vendor engine into other projects
```

## Commands

```bash
npm run build         # Compile TypeScript (src/ → dist/)
npm run dev           # Watch mode compilation
npm test              # Build, then run test/*.test.js
```

The CLI auto-rebuilds when source files change (hash-based detection in `domain.ts`).

## Running Koji

```bash
# Against koji's own vault (default)
node dist/cli.js list --ai
node dist/cli.js board --ai
node dist/cli.js know dump --ai

# Against the space program example
KOJI_VAULT=examples/space-program/vault node dist/cli.js list --ai
KOJI_VAULT=examples/space-program/vault node dist/cli.js know dump --ai
```

Always use `--ai` flag for machine-readable output when scripting or as an LLM.

## Key Interfaces

Config is in `src/gojira.conf.ts`. The `GojiraConfig` interface:
- `vaultDir`: path to vault relative to project root
- `preset`: optional preset identifier (tracker, research, exam, general)
- `currentSprint`: active sprint ID (ISO week format: 2026-W13)
- `domains`: array of domain prefixes (ENGINE, CLI, VAULT, DOCS, PRESET)
- `statuses`: ordered status flow
- `taskTypes`: allowed task types
- `knowledgeCategories`: concept, pattern, flow, rule, decision

## Vault Structure

Every vault follows the same directory convention:
- `_templates/` — markdown templates with `{{PLACEHOLDER}}` variables
- `_views/` — Dataview dashboard pages
- `domains/` — one file per domain
- `tasks/` — individual work items (file naming: `<ID>-<slug>.md`)
- `epics/` — multi-task work items
- `knowledge/` — domain concepts, patterns, flows, rules, decisions
- `sprints/` — time-boxed work periods

## Preset System

Presets live in `presets/<name>/`:
- `conf.template.ts` — default config values
- `templates/` — markdown templates
- `views/` — Dataview dashboard pages
- `guide.md` — methodology guide

Phase 2 will add `koji init --preset <name>` to scaffold new vaults.

## Task Management

Koji dogfoods itself. The vault contains tasks for koji's own development.

```bash
node dist/cli.js list --ai          # See current sprint tasks
node dist/cli.js board --ai         # Kanban view
node dist/cli.js know dump --ai     # Knowledge base dump
```

Domains: ENGINE (core lib), CLI (routing/flags), VAULT (structure/templates), DOCS (documentation/examples), PRESET (preset system).

## Naming Conventions

- Files: `kebab-case.ts`
- Task IDs: `DOMAIN-NNN` (e.g. ENGINE-001)
- Epic IDs: `DOMAIN-ENNN` (e.g. ENGINE-E001)
- Knowledge IDs: `K-NNN` (e.g. K-001)
- Sprint IDs: `YYYY-WNN` (e.g. 2026-W13)
