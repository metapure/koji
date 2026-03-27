---
title: Research Guide
---

# Research Guide

How to use koji as a research vault. This guide covers the research workflow, entry types, and progressive understanding model.

---

## The Research Workflow

Research isn't linear. You capture fragments, process them into understanding, and eventually connect them into a coherent picture. Koji's research preset models this with four statuses that represent depth of understanding, not task progress.

### Statuses

| Status | Meaning |
|--------|---------|
| **captured** | Raw material. You found it, noted it, haven't processed it yet. |
| **processing** | You're actively working through it — reading, annotating, questioning. |
| **understood** | You've internalized the key ideas. Could explain it to someone else. |
| **connected** | Linked to other concepts in your vault. Part of your mental model. |

The flow is progressive: `captured → processing → understood → connected`

Not everything needs to reach "connected." Some notes stay at "understood" — that's fine. The statuses help you see where your understanding is thin.

---

## Entry Types

| Type | When to use |
|------|-------------|
| **note** | A piece of information worth capturing. Facts, observations, summaries. |
| **question** | Something you don't understand yet. A gap in knowledge to investigate. |
| **insight** | A realization or connection you've made. Your own thinking, not just facts. |
| **source** | A book, paper, documentary, article, or other reference material. |
| **synthesis** | A longer piece that weaves multiple notes/insights into a coherent narrative. |
| **timeline** | A chronological sequence of events. Useful for historical research. |

---

## Domains

Domains are topic areas — bounded contexts for your research. Configure them in `gojira.conf.ts` to match your subject matter.

Use `koji domain add <NAME>` to add new ones as your research expands.

---

## Knowledge Entries

The knowledge base (`vault/knowledge/`) is for foundational concepts that appear across multiple entries. Think of it as your personal glossary — terms, principles, laws, and patterns that keep coming up.

Categories: **concept** (definitions), **pattern** (recurring structures), **flow** (processes), **rule** (invariants/laws), **decision** (choices you've made about interpretation).

---

## CLI Quick Reference

```bash
# Capture new entries
koji task new -d APOLLO -t "Saturn V first stage separation" --type note
koji task new -d PROPULSION -t "Why did F-1 suffer combustion instability?" --type question
koji task new -d PROPULSION -t "RS-25 reusability was the real breakthrough" --type insight
koji task new -d APOLLO -t "Rocket Men by Robert Kurson" --type source

# Move through understanding
koji task move APOLLO-001 processing
koji task move APOLLO-001 understood
koji task move APOLLO-001 connected

# Browse
koji list                          # all entries
koji list APOLLO                   # filter by domain
koji list --type question          # all open questions
koji board                         # kanban by status

# Knowledge base
koji know new -t "staging" -d PROPULSION -c concept
koji know dump                     # full knowledge dump
```

---

## Working with Obsidian

Open `vault/` in Obsidian with the Dataview plugin. The views give you:
- **dashboard** — overview of all entries by status
- **knowledge-map** — all knowledge entries by category
- **open-questions** — questions grouped by investigation status

Use wikilinks (`[[entry-name]]`) to connect entries to each other. The connections are what turn isolated notes into a knowledge graph.

---

## For LLMs

If you're an AI agent working with a research vault:
- All structured data is in YAML frontmatter
- Use `koji list --ai` for a parseable overview
- Use `koji know dump --ai` for the knowledge base
- Entry types (note, question, insight, source, synthesis, timeline) indicate the kind of content
- Statuses (captured, processing, understood, connected) indicate depth of understanding, not task completion
