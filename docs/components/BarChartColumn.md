---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:988","name":"BarChartColumn · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-988"}
covers: [{"set":"BarChartColumn","id":"1681:800"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:3514e3b5a95befb2"
body-hash: "sha256:279230963b938a94"
lint: []
---


## Overview

One column of a BarChart: optional value, the bar, and the category label under it. The bar height comes from the value (0–100) against the 240 px plot.

Code: &lt;BarChartColumn value="86%" label="Trusted Infrastructure and Investment" hasValue dir="ltr" /&gt;

## Cases

```jsx
<BarChartColumn hasValue value="86%" tone="success">Trusted Infrastructure and Investment</BarChartColumn>
<BarChartColumn hasValue value="86%" tone="success">Trusted Infrastructure and Investment</BarChartColumn>
```

| Part | Style | Notes |
|---|---|---|
| value | text · label | Above the bar when hasValue is on. Percentages stay Latin in RTL. |
| bar | chart series or status token | Height = value % of the plot. Set by barArea padding-top (240 − 240 × value / 100), never by resizing. |
| label | text · body/xs · text/secondary | Centred, wraps to 3 lines. |

## Composition

Auto layout, vertical, centred: value, barArea (fixed 240 px, bar pinned to the bottom), label. Width fills the column slot of BarChart.

## Rules

Use inside BarChart only. Palette (series or status) is set on the BarChart, not per column.
