---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:3290","name":"ProjectPerformanceCard · docs","page":"Card","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-3290"}
covers: [{"set":"ProjectPerformanceCard","id":"1687:1271"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:5cdf54d4d3e52b1c"
body-hash: "sha256:9525cf04f222e1fe"
lint: []
---


## Overview

Card for one project in Performance by project: name, status, parent path, planned vs actual progress and achievement.

&lt;ProjectPerformanceCard title="Identity Access Hardening" status="onTrack" parent="Trusted Data and Cyber Foundations · …" planned="70%" actual="64%" achievement="91%" achievementTone="success" dir="ltr" /&gt;

## Cases

*Example (ProjectPerformanceCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-3500).*

*Example (ProjectPerformanceCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-3527).*

| Part | Style | Notes |
|---|---|---|
| header | title + Badge | Project name (2 lines max) and status badge. |
| parent | text · body/xs · text/secondary | Initiative · goal path. |
| plannedActual | two items with icons | Planned % and Actual %. |
| achievement | label + value · text/{achievementTone} | success ≥ 70%, warning 50–69%, error &lt; 50%. |

## Composition

Auto layout, vertical. Cards sit 5 per row with Pagination under the row.

## Rules

Tone of the achievement comes from the value. Use the same thresholds as RadarLabel and BarChart.
