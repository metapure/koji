---
name: gojira-tracker
description: Track and manage task tickets, epics, sprints, and project knowledge using the gojira CLI. Use when the user mentions tasks, tickets, sprints, epics, kanban board, task status, backlog, knowledge base, glossary, domain concepts, or references ticket IDs (e.g. PAY-001, TOWER-FIGHT-003, MOBILE-012, AUTH-E001, K-001).
---

# Gojira Task Tracker

Obsidian-powered sprint board / research vault. Each project has its own `gojira/` directory (or symlink) at the git root containing the vault and CLI.

## Running Commands

Use the `koji` shell function, which auto-resolves the `gojira/` directory from the current workspace. Always append `--ai` for machine-readable output:

```bash
koji <command> --ai
```

`koji` must run from inside a git repo that contains a `gojira/` directory. Set `working_directory` to the current workspace root.

### Multi-Vault Support

Use `KOJI_VAULT` env var to point at a different vault without changing config:

```bash
KOJI_VAULT=examples/space-program/vault koji know dump --ai
KOJI_VAULT=/path/to/shared/vault koji board --ai
```

## Discovering Project Config

Domains, current sprint, preset, and other settings vary per project. When you need them, read `gojira/src/gojira.conf.ts` (or `src/gojira.conf.ts` if you're in the koji repo itself) from the workspace root. Do not assume which domains exist — discover them.

## Configuration

- **Current sprint:** defined in `gojira.conf.ts` → `currentSprint` (rebuild with `npm run build` after editing)
- **Domains:** project-specific — read the config to find them
- **Statuses:** depends on preset (tracker: backlog/todo/in-progress/review/done; research: captured/processing/understood/connected)
- **Task types:** depends on preset (tracker: story/bug/chore; research: note/question/insight/source/synthesis/timeline)

## Quick Reference

### View tasks

```bash
koji list --ai
koji list PLATFORM --ai
koji list in-progress @mark --ai
koji list PAY bug --ai
koji list --all --ai           # across all sprints

koji board --ai
koji board AUTH --ai
```

### Show a task or epic

```bash
# Bare ID auto-detects task vs epic
koji PAY-001 --ai
koji TOWER-FIGHT-E001 --ai

# Explicit
koji task show PAY-001 --ai
koji epic show PAY-E002 --ai
```

### Create a task

```bash
koji task new --domain MOBILE --title "Description here" --ai
# Optional flags: --sprint, --assignee/-a, --points/-p, --parent, --type
koji task new -d PAY -t "Fix fee calc" --type bug -a mark -p 3 --ai
```

### Move / update tasks

```bash
koji task move PAY-001 in-progress --ai
koji done PAY-001 --ai              # shortcut for done
koji mv PAY-001 review --ai         # shortcut for any status

koji task assign PAY-001 mark --ai
```

### Epics

```bash
koji epic new --domain AUTH --title "Partner Codes" --ai
koji epic list --ai
koji epic list PAY --ai              # filter by domain
koji epic show AUTH-E001 --ai        # details + child tasks
```

### Sprints

```bash
koji sprint new --id 2026-W12 --goal "Ship referrals" --ai
koji sprint close 2026-W11 --ai      # shows carry-over
```

### Knowledge base

```bash
koji know dump --ai                    # compact dump of all project knowledge
koji know list --ai                    # list all entries
koji know list CARDS --ai              # filter by domain
koji know list --category pattern --ai # filter by category
koji know show K-001 --ai             # show a specific entry
koji know new -t "recharge" -d CARDS -c concept --ai  # create entry
koji K-001 --ai                       # bare ID auto-detected
```

Knowledge entries cover: concepts (domain terms), patterns (code conventions), flows (end-to-end processes), rules (invariants), and decisions (ADRs). When you encounter unfamiliar domain-specific terms or need to understand project patterns, check knowledge first before exploring the codebase.

### Sync tags

```bash
koji task sync --ai
```

## Task File Structure

Tasks live in `vault/tasks/` (relative to the gojira directory or workspace root) as markdown with YAML frontmatter:

```yaml
id: MOBILE-012
title: Redesign Open New Card screen
type: story          # depends on preset (story/bug/chore or note/question/insight/etc.)
status: backlog      # depends on preset
domain: MOBILE
assignee: ''
sprint: '[[2026-W11]]'
parent: ''           # wikilink to epic
points: 0
blocked_by: []
```

Body has `## Description`, `## Acceptance Criteria`, `## Notes` sections (tracker preset) or `## Summary`, `## Key Points`, `## Connections` (research preset).

You can read task files directly at: `<vault>/tasks/<ID>-<slug>.md`

## Knowledge Entry File Structure

Knowledge entries live in `vault/knowledge/` as markdown with YAML frontmatter:

```yaml
id: K-001
term: recharge
category: concept    # concept | pattern | flow | rule | decision
domain: CARDS
aliases: [K-001, recharge, top-up]
related: []
```

Body sections vary by category (e.g. concept has `## Definition`, `## In Codebase`, `## Related`).

You can read entries directly at: `<vault>/knowledge/<ID>-<slug>.md`

## Workflow Guidelines

1. **Before starting work** on a task: move it to `in-progress` (tracker) or `processing` (research)
2. **When submitting for review**: move to `review` (tracker) or `understood` (research)
3. **When done**: move to `done` (tracker) or `connected` (research)
4. **When creating tasks**: use the domain that matches the work area
5. **To check what's on your plate**: use `list` with assignee filter
6. **To see sprint progress**: use `board`
