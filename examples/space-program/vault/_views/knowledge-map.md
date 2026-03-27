---
title: Knowledge Map
---

# Knowledge Map

## All Knowledge Entries

```dataview
TABLE term, category, domain
FROM "knowledge"
SORT category ASC, term ASC
```

## Concepts

```dataview
TABLE term, domain, related
FROM "knowledge"
WHERE category = "concept"
SORT term ASC
```

## Patterns

```dataview
TABLE term, domain, related
FROM "knowledge"
WHERE category = "pattern"
SORT term ASC
```

## Flows

```dataview
TABLE term, domain, related
FROM "knowledge"
WHERE category = "flow"
SORT term ASC
```

## Rules / Laws

```dataview
TABLE term, domain, related
FROM "knowledge"
WHERE category = "rule"
SORT term ASC
```

## Decisions

```dataview
TABLE term, domain, related
FROM "knowledge"
WHERE category = "decision"
SORT term ASC
```
