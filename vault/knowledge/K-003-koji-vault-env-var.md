---
id: "K-003"
aliases:
  - "K-003"
  - "KOJI_VAULT"
  - "vault override"
term: "KOJI_VAULT"
category: "pattern"
domain: "ENGINE"
related: []
tags:
  - "knowledge/pattern"
  - "domain/ENGINE"
created: "2026-03-22"
updated: "2026-03-22"
---

## Definition

`KOJI_VAULT` is an environment variable that overrides the vault path at runtime. When set, koji resolves it with `path.resolve()` instead of using the `vaultDir` from `gojira.conf.ts`.

Use cases:
- Running examples without swapping config: `KOJI_VAULT=examples/space-program/vault koji know dump --ai`
- Pointing at a shared vault from multiple projects
- CI/CD or scripting scenarios where config editing is impractical

## In Codebase

- Implemented in `src/lib/config.ts`, line where `VAULT` is defined
- Falls back to `path.join(ROOT, conf.vaultDir)` when not set

## Related

- The `vaultDir` config field is the default (usually `'vault'`)
- `rootPath()` still resolves relative to the config file location, not the vault
