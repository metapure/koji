---
id: CLI-002
aliases:
  - CLI-002
title: Update vendor.sh source stamp
type: chore
status: done
domain: CLI
assignee: orsen
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E001]]'
points: 1
blocked_by: []
tags:
  - domain/CLI
  - status/done
  - type/chore
  - assignee/orsen
created: '2026-03-22'
updated: '2026-03-27'
---

## Description

Change the version stamp in `vendor.sh` from `source: bbank/gojira` to `source: koji`. Otherwise identical behavior.

## Acceptance Criteria
- [ ] Version stamp says `source: koji`
- [ ] `vendor.sh` still functions correctly

## Notes
