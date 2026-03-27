---
id: "PRESET-E001"
aliases:
  - "PRESET-E001"
title: "Phase 2: koji init --preset command"
domain: "PRESET"
status: active
created: "2026-03-22"
---

## Overview

Build the `koji init --preset` command that replaces `vendor.sh` for new projects. Running `koji init --preset tracker` (or `research`, etc.) in a directory should scaffold:

1. `gojira/src/gojira.conf.ts` from the preset's `conf.template.ts`
2. `gojira/vault/` directory with `_templates/`, `_views/`, `domains/`, and all standard subdirs
3. Template and view files from the preset's template pack
4. `guide.md` and `vault-keeper.md` from the preset
5. `home.md` adapted to the preset
6. `.cursor/skills/gojira-tracker/SKILL.md`
7. Engine files (`src/lib/`, `cli.ts`, `types.ts`, `package.json`, `tsconfig.json`)

The command should also support interactive prompts for project-specific values (domains, assignee alias, initial sprint ID) when not provided via flags.

`vendor.sh` continues to work for engine-only updates to existing projects. `koji init` is for first-time setup.

Depends on Phase 1 being complete (ENGINE-E001 -- done).

## Tasks

```dataview
TABLE status, assignee, sprint, points, title
FROM "tasks"
WHERE parent = this.file.link
SORT status ASC
```
