---
id: PRESET-005
aliases:
  - PRESET-005
title: Scaffold vault directory structure from preset
type: story
status: backlog
domain: PRESET
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 3
blocked_by: []
tags:
  - domain/PRESET
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Given a loaded preset and a target directory, create the full vault directory structure:

```
<target>/gojira/vault/
  _templates/     <- preset templates
  _views/         <- preset views
  domains/        <- .gitkeep (domains created by config, not scaffold)
  epics/          <- .gitkeep
  tasks/          <- .gitkeep
  knowledge/      <- .gitkeep
  sprints/        <- .gitkeep
  standups/       <- .gitkeep
  home.md         <- generated from preset (tracker vs research have different home pages)
  guide.md        <- from preset
  vault-keeper.md <- from preset (if exists)
```

The function takes the loaded preset object and the target path, creates all directories, writes all template/view files, and generates `home.md`.

## Acceptance Criteria
- [ ] All vault subdirectories created with `.gitkeep` files
- [ ] Templates written to `_templates/`
- [ ] Views written to `_views/`
- [ ] `guide.md` written from preset
- [ ] `vault-keeper.md` written from preset (tracker only)
- [ ] `home.md` generated with preset-appropriate Dataview queries
- [ ] Idempotent — doesn't overwrite existing vault files

## Notes

`home.md` needs to differ by preset: tracker shows sprint progress, research shows capture/processing status. Consider making `home.md` a template in the preset pack.
