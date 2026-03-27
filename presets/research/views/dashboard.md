---
title: Research Dashboard
---

# Research Dashboard

## Recently Captured

```dataview
TABLE title, type, domain
FROM "tasks"
WHERE status = "captured"
SORT created DESC
LIMIT 10
```

## Currently Processing

```dataview
TABLE title, type, domain
FROM "tasks"
WHERE status = "processing"
SORT domain ASC, id ASC
```

## Understood

```dataview
TABLE title, type, domain
FROM "tasks"
WHERE status = "understood"
SORT domain ASC, id ASC
```

## Connected

```dataview
TABLE title, type, domain
FROM "tasks"
WHERE status = "connected"
SORT domain ASC, id ASC
```

## By Domain

```dataview
TABLE length(rows) AS "Entries", rows.type AS "Types"
FROM "tasks"
GROUP BY domain
SORT domain ASC
```
