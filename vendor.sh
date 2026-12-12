#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SOURCE="$SCRIPT_DIR"

usage() {
  cat <<EOF
Usage: $(basename "$0") <target-project-dir>

Vendors the gojira CLI engine into <target>/gojira/.
Copies only engine files (src/lib/, cli.ts, types.ts, test/, package.json, tsconfig.json).
Preserves existing gojira.conf.ts and vault/ in the target.

First run also scaffolds a starter gojira.conf.ts and empty vault structure.
EOF
  exit 1
}

TARGET_ROOT="${1:-}"
[[ -z "$TARGET_ROOT" ]] && usage
TARGET_ROOT="$(cd "$TARGET_ROOT" && pwd)"
[[ ! -d "$TARGET_ROOT" ]] && echo "Error: $TARGET_ROOT is not a directory" && exit 1

TARGET="$TARGET_ROOT/gojira"
mkdir -p "$TARGET/src/lib" "$TARGET/completions" "$TARGET/test"

# --- Engine sync ---
echo "Syncing engine → $TARGET"
rsync -a --delete "$SOURCE/src/lib/" "$TARGET/src/lib/"
cp "$SOURCE/src/cli.ts"   "$TARGET/src/"
cp "$SOURCE/src/types.ts"  "$TARGET/src/"
cp "$SOURCE/package.json"  "$TARGET/"
cp "$SOURCE/tsconfig.json" "$TARGET/"
cp "$SOURCE/completions/"* "$TARGET/completions/" 2>/dev/null || true
rsync -a --delete "$SOURCE/test/" "$TARGET/test/"

# --- Version stamp ---
COMMIT=$(git -C "$SOURCE" rev-parse --short HEAD 2>/dev/null || echo "unknown")
COMMIT_DATE=$(git -C "$SOURCE" log -1 --format='%ci' HEAD 2>/dev/null || echo "unknown")
cat > "$TARGET/.gojira-engine-version" <<EOF
source: koji
commit: $COMMIT
date:   $COMMIT_DATE
synced: $(date -u +"%Y-%m-%dT%H:%M:%SZ")
EOF
echo "  Stamped .gojira-engine-version ($COMMIT)"

# --- Scaffold gojira.conf.ts (first run only) ---
if [[ ! -f "$TARGET/src/gojira.conf.ts" ]]; then
  echo "  Scaffolding gojira.conf.ts (edit domains/sprint for your project)"
  cat > "$TARGET/src/gojira.conf.ts" <<'CONF'
import type { GojiraConfig } from './types.js';

const config: GojiraConfig = {
  vaultDir: 'vault',
  currentSprint: '',
  domains: ['GENERAL', 'WAY'],
  statuses: ['backlog', 'todo', 'in-progress', 'review', 'done', 'canceled'],
  taskTypes: ['story', 'bug', 'chore', 'research', 'prototype', 'grilling', 'errand'],
  assigneeAlias: '',
  knowledgeCategories: ['concept', 'pattern', 'flow', 'rule', 'decision'],
};

export default config;
CONF
fi

# --- Scaffold vault (first run only) ---
if [[ ! -d "$TARGET/vault" ]]; then
  echo "  Scaffolding vault structure"
  mkdir -p "$TARGET/vault"/{_templates,_views,domains,epics,sprints,standups,tasks,knowledge}
  touch "$TARGET/vault"/{domains,epics,sprints,standups,tasks,knowledge}/.gitkeep

  cp "$SOURCE/vault/_templates/"*.md "$TARGET/vault/_templates/"
  cp "$SOURCE/vault/_views/board.md" "$TARGET/vault/_views/"
  cp "$SOURCE/vault/_views/knowledge-index.md" "$TARGET/vault/_views/" 2>/dev/null || true
  cp "$SOURCE/vault/guide.md"        "$TARGET/vault/"
  cp "$SOURCE/vault/domains/WAY.md"  "$TARGET/vault/domains/" 2>/dev/null || true

  cat > "$TARGET/vault/home.md" <<'HOME'
---
title: Gojira Home
---

# Gojira

Sprint board for this project. Use the CLI (`koji`) to create and manage work, or open this vault in Obsidian.

---

## Current Sprint

```dataview
TABLE goal, start, end, status
FROM "sprints"
WHERE status = "active"
SORT start DESC
LIMIT 1
```

## In Progress

```dataview
TABLE assignee, points, domain, title
FROM "tasks"
WHERE status = "in-progress"
SORT domain ASC, id ASC
```

## In Review

```dataview
TABLE assignee, points, domain, title
FROM "tasks"
WHERE status = "review"
SORT domain ASC, id ASC
```

## Blocked

```dataview
TABLE assignee, points, title, blocked_by
FROM "tasks"
WHERE length(blocked_by) > 0 AND status != "done"
SORT id ASC
```
HOME
fi

echo ""
echo "Done! Next steps:"
echo "  cd $TARGET && npm install && npm run build"
echo ""
echo "Add to your project's .gitignore:"
echo "  gojira/.build-hash"
echo "  gojira/vault/.search-cache.json"
echo "  gojira/vault/.obsidian/plugins/*/main.js"
echo "  gojira/vault/.obsidian/plugins/*/styles.css"
echo "  gojira/vault/.obsidian/workspace.json"
echo ""
echo "Then edit gojira/src/gojira.conf.ts with your project's domains and sprint."
