---
id: VAULT-003
aliases:
  - VAULT-003
title: Scaffold .obsidian/ directory with Dataview plugin config
type: story
status: backlog
domain: VAULT
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[PRESET-E001-koji-init-command|PRESET-E001]]'
points: 2
blocked_by: []
tags:
  - domain/VAULT
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Create the `.obsidian/` directory structure that koji scaffolds into new vaults, stored as a reference in the koji repo (used by both `koji init` and the tracker preset).

Files to create in koji's own vault (and in the preset pack):
- `.obsidian/app.json` — `{"livePreview": true, "readableLineLength": true}`
- `.obsidian/community-plugins.json` — `["dataview"]`
- `.obsidian/core-plugins.json` — enable tags, outgoing-links, page-preview
- `.obsidian/plugins/dataview/manifest.json` — Dataview plugin manifest (id, name, version)
- `.obsidian/graph.json` — default graph colors for tag groups
- `.obsidian/snippets/gojira-tags.css` — CSS for status/domain/type tag colors

This task creates the reference files. PRESET-008 copies them during `koji init`.

## Acceptance Criteria
- [ ] `.obsidian/` directory exists in koji's own vault
- [ ] `community-plugins.json` lists dataview
- [ ] Dataview manifest.json has correct id and version
- [ ] CSS snippet provides readable tag coloring
- [ ] All `.obsidian/` files are committed (except workspace.json, plugin main.js/styles.css — those stay gitignored)

## Notes

Reference the bbank vault's `.obsidian/` for the correct Dataview manifest version and settings.
