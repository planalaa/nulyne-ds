---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1607:236","name":"CoverageGrid · docs","page":"CoverageGrid","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-236"}
covers: [{"set":"CoverageGrid","id":"1512:421"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:b5d05899991159fa"
body-hash: "sha256:3dcff40ea29ef318"
lint: []
---


## Overview

Editions list header: which periods have an edition (published, due, missing…) by year, with a scope filter, totals, alerts and legend. Reference 6949:36336.

Code: &lt;CoverageGrid scope totals={{published,due,missing}} rows={years} onHide /&gt;   Figma: CoverageGrid dir; rows slot (one row per year of PeriodChips), scope Select and Hide link exposed; counts are text

## Cases

*Example (CoverageGrid): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-284).*

*Example (CoverageGrid): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=2018-813).*

*Example (CoverageGrid): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=2018-1396).*

| Part | Style | Notes |
|---|---|---|
| rows (slot) | year label + 12 PeriodChips | Jan · Feb · Q1 · Apr · May · Q2 · Jul · Aug · Q3 · Oct · Nov · Year. Years outside the strategy use status=outside. |
| scope | Select | Whole strategy / goal / project. |
| totals | text | "10 published · 1 due · 3 missing": count bodyStrong.lg, label body.sm; missing count text.error. |
| Hide | Button link | Collapses the grid ("Show coverage" brings it back; case documented only). |
| alerts | Alert error / warning | Missing editions and the due period, below the grid. |
| legend | text + swatches | Published · Due · Missing · Not required · Not ended · Outside the strategy · Draft. |

## Composition

Card: bg.surface, border.subtle, radius.md, padding space.lg; header row, grid (gap space.xs), alerts, legend.

Grid is a table with row headers (years); each chip is a button with a full aria-label.

## Rules

Quarter and year cells sit after their last month.

RTL: months run right to left; quarter labels ر1–ر3.
