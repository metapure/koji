---
id: PRESET-008
aliases:
  - PRESET-008
title: Scaffold .cursor/skills and .obsidian directories
type: story
status: backlog
domain: PRESET
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 2
blocked_by: []
tags:
  - domain/PRESET
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

During `koji init`, scaffold the Cursor skill and Obsidian config into the target project:

**Cursor skill** (`<target>/.cursor/skills/gojira-tracker/SKILL.md`):
- Copy from koji's own skill file
- Only write if `.cursor/` doesn't already have a conflicting skill

**Obsidian** (`<target>/gojira/vault/.obsidian/`):
- `app.json` — basic Obsidian settings
- `community-plugins.json` — `["dataview"]`
- `plugins/dataview/manifest.json` — Dataview plugin manifest
- `graph.json` — default graph settings
- `snippets/gojira-tags.css` — tag styling for status/domain/type tags

## Acceptance Criteria
- [ ] `.cursor/skills/gojira-tracker/SKILL.md` created in target project root
- [ ] Skill file has no hardcoded domains (says "discover from config")
- [ ] `.obsidian/` directory created inside vault with Dataview config
- [ ] `community-plugins.json` lists dataview
- [ ] CSS snippet for tag styling included
- [ ] Skip Cursor skill if target already has one (print notice)

## Notes

The `.obsidian/` scaffolding means Obsidian users get Dataview working out of the box without manual plugin installation. The actual plugin JS files (`main.js`, `styles.css`) are `.gitignore`d — Obsidian downloads them on first open.
