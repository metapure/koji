---
id: ENGINE-E003
aliases:
  - ENGINE-E003
title: 'Phase 4: LLM Commands'
domain: ENGINE
status: backlog
created: '2026-03-27'
---

## Overview

LLM-powered commands that use the vault as context for AI-assisted research and knowledge synthesis.

- **`koji explain`** — explain a knowledge concept using vault context (feeds related entries as context to an LLM)
- **`koji generate`** — generate a new entry (note, question, insight) from a prompt + vault context
- **`koji connect`** — suggest connections between entries based on semantic similarity
- **`koji synthesize`** — produce a synthesis entry weaving multiple notes/insights into a narrative

Requires an LLM provider (OpenAI, Anthropic, or local via Ollama). Configuration via env vars or config field. The vault's existing semantic search embeddings can bootstrap the connection logic.

Depends on Phase 3 (ENGINE-E002) for the mature knowledge graph that makes LLM commands useful.


## Tasks

```dataview
TABLE status, assignee, sprint, points, title
FROM "tasks"
WHERE parent = this.file.link
SORT status ASC
```
