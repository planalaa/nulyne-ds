---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:1543","name":"ComparisonBarChart · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-1543"}
covers: [{"set":"ComparisonBarChart","id":"1685:1213"},{"set":"ComparisonBarRow","id":"1685:936","section":"ComparisonBarRow · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:084a7755fbb6ac98"
body-hash: "sha256:611e8a2212a7a474"
lint: []
---


## Overview

Target vs actual for each KPI on one 0–100 scale, with variance and status. Rows are ComparisonBarRow.

&lt;ComparisonBarChart dir="ltr"&gt;{rows}&lt;/ComparisonBarChart&gt;  
&lt;ComparisonBarRow title caption="Target 20 · Actual 24" variance="+4" varianceTone="error" hasActual dir="ltr" /&gt;

## Cases

*Example (ComparisonBarChart): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-1753).*

*Example (ComparisonBarChart): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-1836).*

| Part | Style | Notes |
|---|---|---|
| header | text · body/xs | KPI · scale 0 / 25 / 50 / 75 / 100 · Variance · Status. Scale aligns to the 396 px track. |
| targetTrack | Target series colour | Length = target %. Set by end padding: 396 × (1 − value / 100). |
| actualTrack | Actual series colour | Length = actual %. Hidden (hasActual=false) when the KPI is not measured. |
| variance | text · text/{varianceTone} | error = worse than target, success = on target, neutral = not measured (—). |
| statusBadge | Badge | Subtle error 'Below target', subtle success 'On target', outline neutral 'Not measured'. |

## Composition

rows slot: auto layout, vertical. Each row: title block (title + 'Target X · Actual Y'), tracks, variance, badge.

## Rules

Show 10 rows per page with Pagination below. Bar length always comes from the value; in RTL the padding moves to the start side.

## ComparisonBarRow

ComparisonBarRow: covered by this container (it has no docs container of its own). One row of ComparisonBarChart: KPI title + caption, Target bar (chart.series.1) and Actual bar (chart.series.2) on a 0–100 scale, variance (tone by varianceTone) and a status Badge. Bar length = value in code; in Figma set the…  
Code: &lt;ComparisonBarRow target actual hasActual variance varianceTone status /&gt;
