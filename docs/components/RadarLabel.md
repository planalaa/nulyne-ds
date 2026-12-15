---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:1327","name":"RadarLabel · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-1327"}
covers: [{"set":"RadarLabel","id":"1682:917"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:b974d0a604629499"
body-hash: "sha256:735f8ade922c60f8"
lint: []
---


## Overview

Axis label for RadarChart: pillar name with an optional value coloured by status.

Code: &lt;RadarLabel label="Service Modernization" value="47%" hasValue tone="error" dir="ltr" /&gt;

## Cases

```jsx
<RadarLabel hasValue value="86%" tone="success">Strategy</RadarLabel>
<RadarLabel value="86%" hasValue tone="success">Strategy</RadarLabel>
```

| Part | Style | Notes |
|---|---|---|
| label | text · body/xs · text/secondary | Max 150 px, wraps to 2 lines. |
| value | text · text/{tone} | success ≥ 70%, warning 50–69%, error &lt; 50%. neutral when no status applies. |
| alignment | — | Left on the right side of the chart, right on the left side, centred at top and bottom; mirrored in RTL. |

## Composition

Auto layout, vertical, gap 2. Positioned outside the outer ring on each axis by RadarChart (axes=5 or axes=8).

## Rules

Tone follows the value thresholds; don't pick it by hand. Use hasValue=false when the chart only names the axes.
