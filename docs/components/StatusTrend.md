---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1606:438","name":"StatusTrend · docs","page":"Analysis parts","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1606-438"}
covers: [{"set":"StatusTrend","id":"1507:94"},{"set":"StatusTrendDot","id":"1507:83","section":"StatusTrendDot · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:20588dae3b2615b4"
body-hash: "sha256:ce1a71e65c8cc26d"
lint: []
---


## Overview

A row of small status dots, one per edition (oldest → newest), used in Consolidated cards and tables. StatusTrendDot is the single dot.

&lt;StatusTrend dots={[status…]} /&gt;   Figma: StatusTrend dir with slot dots; StatusTrendDot tone = success | warning | error | accent | neutral | info | empty

## Cases

*Example (StatusTrend): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1606-486).*

```jsx
<StatusTrendDot tone="success" />
```

| Part | Style | Notes |
|---|---|---|
| dots (slot) | StatusTrendDot × n | One dot per edition in time order. RTL: oldest on the right. |
| StatusTrendDot.tone | success \| warning \| error \| accent \| neutral \| info \| empty | On track / At risk / Delayed / On hold / Canceled-Completed / In progress (goal) / no analysis (outlined). |
| TableCell type=trend | — | Use TableCell type=trend in tables: it holds an exposed StatusTrend so cells keep table padding and states. |

## Composition

8 px dots, gap space.2xs, centred vertically.

Give the row an aria-label listing the statuses ("Q1 on track, Q2 at risk, Q3 delayed"); dots are aria-hidden.

## Rules

Max 12 dots; beyond that show the latest 12.

Never use the trend alone to show the current status: show the Now badge too.

## StatusTrendDot

StatusTrendDot: covered by this container (it has no docs container of its own). One edition in a StatusTrend. tone follows the status Badge tone (success = on track / in progress / completed, warning = at risk, error = delayed, accent = on hold, neutral = canceled); empty = not in that edition.  
Code: &lt;StatusTrendDot tone /&gt;
