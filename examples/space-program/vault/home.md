---
title: Space Program Research
---

# Space Program Research

A research vault exploring the history of the US space program — from Mercury through the Shuttle era, with a focus on propulsion engineering and the Cold War context that made it all happen.

---

## Recently Captured

```dataview
TABLE title, type, domain
FROM "tasks"
WHERE status = "captured"
SORT created DESC
LIMIT 5
```

## Currently Processing

```dataview
TABLE title, type, domain
FROM "tasks"
WHERE status = "processing"
SORT domain ASC, id ASC
```

## Knowledge Map

```dataview
TABLE term, category, domain
FROM "knowledge"
SORT category ASC, term ASC
```

## By Domain

```dataview
TABLE length(rows) AS "Entries"
FROM "tasks"
GROUP BY domain
SORT domain ASC
```

---

## Navigate

- [[_views/dashboard|Research Dashboard]] — all entries by status
- [[_views/knowledge-map|Knowledge Map]] — concepts, patterns, rules
- [[_views/open-questions|Open Questions]] — what we're still investigating
