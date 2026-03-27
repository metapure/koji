---
title: Current Sprint
---

## Active Sprint

```dataview
TABLE goal, start, end, status
FROM "sprints"
WHERE status = "active"
SORT start DESC
LIMIT 1
```

## Progress

```dataview
TABLE status, assignee, points, title
FROM "tasks"
WHERE sprint.status = "active"
SORT status ASC
```

## By Assignee

```dataview
TABLE length(rows) AS "Tasks", sum(rows.points) AS "Points"
FROM "tasks"
WHERE sprint.status = "active"
GROUP BY assignee
```

## Blocked

```dataview
TABLE assignee, points, title, blocked_by
FROM "tasks"
WHERE sprint.status = "active" AND length(blocked_by) > 0
SORT id ASC
```
