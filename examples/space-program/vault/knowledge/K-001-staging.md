---
id: "K-001"
aliases:
  - "K-001"
  - "staging"
  - "rocket staging"
  - "multi-stage rocket"
term: "staging"
category: "concept"
domain: "PROPULSION"
related: ["escape velocity", "specific impulse"]
tags:
  - "knowledge/concept"
  - "domain/PROPULSION"
created: "2026-03-15"
updated: "2026-03-21"
---

## Definition

Staging is the technique of discarding sections (stages) of a rocket after their propellant is exhausted, so the remaining vehicle has a more favorable mass ratio. Each stage typically has its own engines and propellant tanks.

The Tsiolkovsky rocket equation shows why: delta-v = Isp * g0 * ln(m0/mf). Carrying empty tanks reduces m0/mf, exponentially penalizing final velocity. Dropping them resets the ratio.

## In Codebase

Saturn V used three stages: S-IC (F-1 engines, LOX/RP-1), S-II (J-2 engines, LOX/LH2), S-IVB (single J-2).

## Related

- [[K-002]] escape velocity — the delta-v target that staging helps achieve
- [[K-003]] specific impulse — the efficiency term in the rocket equation
- [[PROPULSION-004]] staging as optimization principle (insight)
