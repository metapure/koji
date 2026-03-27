---
title: Open Questions
---

# Open Questions

Questions that haven't been fully resolved yet.

## Captured (new)

```dataview
TABLE title, domain
FROM "tasks"
WHERE type = "question" AND status = "captured"
SORT created DESC
```

## Processing (investigating)

```dataview
TABLE title, domain
FROM "tasks"
WHERE type = "question" AND status = "processing"
SORT domain ASC
```

## Understood (answered)

```dataview
TABLE title, domain
FROM "tasks"
WHERE type = "question" AND status = "understood"
SORT domain ASC
```
