---
id: ENGINE-008
aliases:
  - ENGINE-008
title: 'LLM provider abstraction (OpenAI, Anthropic, Ollama)'
type: story
status: backlog
domain: ENGINE
assignee: ''
sprint: '[[2026-W13]]'
parent: '[[ENGINE-E003-phase-4-llm-commands|ENGINE-E003]]'
points: 5
blocked_by: []
tags:
  - domain/ENGINE
  - status/backlog
  - type/story
created: '2026-03-27'
updated: '2026-03-27'
---

## Description

Create `src/lib/llm.ts` — an abstraction layer for LLM API calls that supports multiple providers via a common interface.

```typescript
interface LlmProvider {
  complete(prompt: string, options?: { maxTokens?: number; temperature?: number }): Promise<string>;
}
```

Providers:
- **OpenAI** — `KOJI_LLM_PROVIDER=openai`, `KOJI_OPENAI_API_KEY`, `KOJI_OPENAI_MODEL` (default: gpt-4o-mini)
- **Anthropic** — `KOJI_LLM_PROVIDER=anthropic`, `KOJI_ANTHROPIC_API_KEY`, `KOJI_ANTHROPIC_MODEL` (default: claude-sonnet)
- **Ollama** — `KOJI_LLM_PROVIDER=ollama`, `KOJI_OLLAMA_URL` (default: localhost:11434), `KOJI_OLLAMA_MODEL`

Use `fetch` (built into Node 22) for all providers — no SDK dependencies. Provider selection via env vars, optionally configurable in `gojira.conf.ts`.

## Acceptance Criteria
- [ ] Common `LlmProvider` interface with `complete()` method
- [ ] OpenAI provider using fetch against `/v1/chat/completions`
- [ ] Anthropic provider using fetch against `/v1/messages`
- [ ] Ollama provider using fetch against `/api/generate`
- [ ] Clear error when no provider configured
- [ ] No external dependencies (fetch only)

## Notes

Keep it minimal. The LLM commands (explain, generate, connect, synthesize) build on this, but the provider layer should be a clean, thin abstraction.
