---
id: "K-003"
aliases:
  - "K-003"
  - "specific impulse"
  - "Isp"
term: "specific impulse"
category: "concept"
domain: "PROPULSION"
related: ["staging", "escape velocity"]
tags:
  - "knowledge/concept"
  - "domain/PROPULSION"
created: "2026-03-16"
updated: "2026-03-21"
---

## Definition

Specific impulse (Isp) measures how efficiently a rocket engine converts propellant into thrust. Defined as thrust per unit weight-flow of propellant, measured in seconds. Higher Isp = more delta-v per kilogram of propellant.

Formula: Isp = F / (m_dot * g0), or equivalently, Isp = v_e / g0 where v_e is the effective exhaust velocity.

Key values:
- **F-1 (LOX/RP-1):** 263s sea level, 304s vacuum
- **J-2 (LOX/LH2):** 421s vacuum
- **RS-25 (LOX/LH2):** 366s sea level, 452s vacuum
- **Solid rocket boosters:** ~242s

LOX/LH2 gives higher Isp than LOX/RP-1, but hydrogen's low density requires much larger tanks. This is why Saturn V used kerosene for the first stage (where thrust-to-weight matters most) and hydrogen for upper stages (where efficiency matters most).

## In Codebase

The choice of propellant combination drove Saturn V's staging architecture: dense, high-thrust LOX/RP-1 for the gravity fight, efficient LOX/LH2 for the speed fight.

## Related

- [[K-001]] staging — the structural technique that complements Isp optimization
- [[K-002]] escape velocity — the delta-v budget that Isp determines how to fill
- [[PROPULSION-001]] F-1 engine (LOX/RP-1, 263s Isp)
- [[PROPULSION-003]] RS-25 engine (LOX/LH2, 452s Isp)
