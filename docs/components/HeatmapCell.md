---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:1919","name":"HeatmapCell · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-1919"}
covers: [{"set":"HeatmapCell","id":"1686:1082"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:f1da94ed8f8f17c4"
body-hash: "sha256:8ba74eee191bdc3d"
lint: []
---


## Overview

One count in the risk heatmap. Colour = severity, intensity = how many risks fall in the cell.

Code: &lt;HeatmapCell severity="severe" intensity="medium" count="2" isSelected={false} dir="ltr" /&gt;

## Cases

```jsx
<HeatmapCell count="2" severity="severe" intensity="low">2</HeatmapCell>
<HeatmapCell count="2" severity="severe" intensity="low">2</HeatmapCell>
```

| Part | Style | Notes |
|---|---|---|
| fill | chart/level/1–5 | severe → low. severity=none is the empty cell and shows '–'. |
| intensity | low · medium · high | Opacity band of the severity colour. |
| count | text · body/md | Counts use Latin digits in both directions. |
| selected | border | isSelected marks the cell that opens the Tooltip (TooltipListItem list). |

## Composition

Fixed-size cell, count centred. Cells sit in a grid: one row per pillar, one column per severity.

## Rules

Keep the count-to-intensity bands the same on every tab. Use a Tooltip with TooltipListItem to list the projects behind a count.
