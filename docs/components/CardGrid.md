---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"412:2598","name":"CardGrid · docs","page":"CardGrid","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=412-2598"}
covers: [{"set":"CardGrid","id":"399:2027"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:4962aae76a0d455d"
body-hash: "sha256:2086b77c110ea854"
lint: []
---
## Overview

CardGrid: a library or overview of Cards on the 12-column grid, with Pagination on the end side.

When to use: records users browse and open one at a time, where each item needs a few lines, badges or actions: pillars, assessment models, assessments (Insights Pillar Library, Assessment Models, Score Scales, Responses, the dashboard’s Ongoing Assessments). columns=3 for libraries; columns=2 when cards carry progress or more content.

When not to use: records users compare across columns, sort or select in bulk: use a DataPanel (table). Fewer than three items: place Cards directly. Never mix card types in one grid.

Rules: one card type per grid, with the same parts in the same order. Pages of 6 or 9 (3 columns) or 4 or 6 (2 columns). Pagination below, on the end side; turn it off (hasPagination) when everything fits. No results: EmptyState instead of the grid, FilterBar kept above. A grid / list view toggle lives in the PageHeader and swaps CardGrid for DataPanel. Inside a Panel (e.g. Detail workshop Strategic Scope, 6 StatCards) use columns=2, hasPagination off, gap space.md.

Code: &lt;CardGrid columns={3}&gt; renders &lt;ul&gt; with display:grid; grid-template-columns: repeat(12, 1fr); gap: var(--nl-space-lg) (var(--nl-space-md) inside a Panel); each Card &lt;li&gt; spans 12/columns. Pagination is a separate &lt;nav aria-label="Pagination"&gt; under the list.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Card width | 447 (3 columns), 682 (2 columns) | 448 · 684 (span 4 / span 6) | 12-column grid; within 2px of Insights. |
| Gap | 24 both directions | space.lg both directions | Same. |
| Pagination | Right-aligned, no current page | Pagination component on the end side, with current page | See the Pagination page. |
| Cards | Insights card frames | Card with slot parts (CardHeader, CardMeta, CardActions…) | See the Card page. |

## Anatomy

*Example (CardGrid): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=412-2657).*

1  cards (slot): wraps; gap space.lg in both directions (space.md inside a Panel); each Card is (width − gaps) / columns — span 4 (columns=3) or 6 (columns=2)  
2  Card × n: one card type, edited directly (Card content is a slot)  
3  paginationRow (hasPagination): Pagination on the end side, gap space.lg above

## Properties

| Figma | Code | Values |
|---|---|---|
| columns (variant) | columns | 2 · 3 |
| dir (variant) | follows the page dir | ltr · rtl (Figma only) |
| hasPagination | pagination shown | true · false |
| slot "cards": Card instances (any number; one card type per grid) | children: Card[] | one card type per grid |

## Do / Don't

### Do

*Example (CardGrid): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=412-2921).*

Use one card type per grid, so every card has the same parts in the same place and users can scan down a column.

### Don't

*Example (Card): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=412-3180).*

*Example (Card): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=412-3259).*

*Example (Card): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=412-3307).*

Don't mix card types in one grid. Different heights and parts break the rows, and users can't compare cards that show different things.
