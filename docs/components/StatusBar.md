---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:2357","name":"StatusBar · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-2357"}
covers: [{"set":"StatusBar","id":"1673:1011"},{"set":"StatusBarSegment","id":"1673:996","section":"StatusBarSegment · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:25986a0101308ec2"
body-hash: "sha256:3f0b1ec4554a4e98"
lint: []
---


## Overview

Segmented bar that splits a whole into parts. Segments are StatusBarSegment; the legend is StatusLegendItem.

&lt;StatusBar dir="ltr"&gt;  
  &lt;StatusBarSegment tone="series1" value={58} /&gt;  
&lt;/StatusBar&gt;

## Cases

*Example (StatusBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-2567).*

*Example (StatusBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-2574).*

| Part | Style | Notes |
|---|---|---|
| segment | StatusBarSegment tone | success, warning, attention, error, completed, neutral, severe → low, series1–3. |
| width | FILL + grow | Each segment grows by its share of the total. |
| track | 12 px, radius full | 2 px gap between segments. |

## Composition

segments slot: auto layout, horizontal. Mirrors in RTL (first segment on the right).

## Rules

neutral is the remainder (not started, unallocated). Keep segment order = legend order.

## StatusBarSegment

StatusBarSegment: covered by this container (it has no docs container of its own). One segment of a StatusBar. Width = share of the total (set in code from the data). Fill = status / severity token.  
Code: &lt;StatusBarSegment tone value /&gt;
