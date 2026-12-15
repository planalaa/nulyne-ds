---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"450:2","name":"SplitLayout · docs","page":"SplitLayout","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=450-2"}
covers: [{"set":"SplitLayout","id":"449:1153"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:ef3581249068a8ef"
body-hash: "sha256:5c105a8c64ce7c27"
lint: []
---
## Overview

SplitLayout: two panes side by side on the 12-column content grid. The start pane holds the list, filter or summary; the end pane holds the detail or the main content.

When to use: list + detail (Pillar Library structure: summary card + 3 cards), two equal panels (charts, forms next to a preview), main content + aside (Assessments). Insights has 68 two-pane rows: 4/8 ×43, 6/6 ×16, 7/5 ×9.

When not to use: a row of equal cards is a CardGrid (2 or 3 columns) or a StatRow (3–5 stats). A page with one panel needs no SplitLayout. Don't nest a SplitLayout inside a SplitLayout.

Rules: lives in the AppShell content slot and fills it (1392 at 1728 with appShell.contentPadding 40). Spans: listDetail 4+8, equal 6+6, mainAside 7+5; gap space.lg (24). Panes are top-aligned and hug their content. “Sidebar + 3 cards” recipe: split=listDetail with a CardGrid columns=3 in the end slot; those cards don't line up with the page columns, as in Insights.

Code: &lt;SplitLayout split="listDetail" start={…} end={…} /&gt;. Use CSS grid (grid-template-columns: repeat(12, 1fr); column-gap: var(--nl-space-lg)) and logical order: start comes first in the DOM, so RTL flips it with no extra code. Below the desktop breakpoint the panes stack, start first.

## Changes from the reference

| Insights | V1.0 | Why |
|---|---|---|
| Pane widths in px: 437 + 926, 660 + 660, 680 + 680, 790 + 570 | Grid spans 4+8, 6+6, 7+5 on 12 columns | One rule instead of five widths; scales with the content area |
| Gap 24 or 25 | space.lg (24) | 25 is drift |
| Content margin about 42 | appShell.contentPadding 40 (decided 19 Nov) | Whole-number columns (94) |
| Pane order hard-coded left/right | start / end slots, dir variant | RTL mirrors without a second layout |

## Anatomy

1  start slot: list, filter, tree or summary. Spans 4 / 6 / 7 columns.  
2  end slot: detail or main content. Spans 8 / 6 / 5 columns.  
3  grid: 12 columns, column gap space.lg, one row that hugs the taller pane.

## Properties

| Property | Values | Default | Notes |
|---|---|---|---|
| split | listDetail \| equal \| mainAside | listDetail | 4+8 · 6+6 · 7+5 columns |
| dir | ltr \| rtl | ltr | rtl puts start on the right |
| start | slot | Panel placeholder | Usually a Panel; can hold several stacked blocks (gap space.lg) |
| end | slot | Panel placeholder | Panel, DataPanel or CardGrid |

## Do / Don't

### Do

Put the list or summary in start and the detail in end, so reading order matches the task.

### Don't

Use SplitLayout for a row of equal cards; use CardGrid or StatRow.
