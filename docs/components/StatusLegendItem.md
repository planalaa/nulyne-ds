---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:2137","name":"StatusLegendItem · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-2137"}
covers: [{"set":"StatusLegendItem","id":"1673:984"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:9b1d830b222d36f7"
body-hash: "sha256:3c4d18ea5e6c6845"
lint: []
---


## Overview

Legend entry: dot, label and value (optional percent). Explains one segment of a StatusBar, donut or chart.

Code: &lt;StatusLegendItem tone="series1" layout="stacked" label="Spent" value="USD 16.2M · 58%" hasValue hasPercent={false} dir="ltr" /&gt;

## Cases

```jsx
<StatusLegendItem hasValue percent="15%" hasPercent value="6" tone="success" layout="inline">On track</StatusLegendItem>
<StatusLegendItem percent="15%" value="6" hasPercent hasValue tone="success" layout="inline">On track</StatusLegendItem>
```

| Part | Style | Notes |
|---|---|---|
| dot | tone colour | Status (success, warning, attention, error, completed, neutral), severity (severe → low) and series1–3 (chart/series/1–3). |
| label | text · body/md · text/secondary | inline: fills the row so values align at the end. |
| value / percent | text · body/md · text/primary | Can be merged into one value, e.g. '4 · 9%'. |

## Composition

inline: one row, label grows, value and percent at the end. stacked: label over value.

## Rules

The tone must match the segment or slice it explains. Order legend items in the same order as the bar.
