---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"410:2197","name":"FilterBar · docs","page":"FilterBar","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=410-2197"}
covers: [{"set":"FilterBar","id":"369:44"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:09edd65950485cc3"
body-hash: "sha256:a82a602d55cfcc8f"
lint: []
---
## Overview

FilterBar: the row above a list, table or card grid. Search on the start side; sort and filter Selects on the end side, in the filters slot.

When to use: above a DataPanel table, a CardGrid or any list users narrow down (Insights Pillar Library, Responses, Roles and Permissions, Assessments History). Put it in a Panel (density=compact) or as the first row of a DataPanel.

When not to use: product-wide search belongs in the TopBar. One setting that changes the whole view (Weekly / Monthly / Yearly) is a ButtonGroup. Page actions (Create New Pillar) go in the PageHeader, never here.

Rules: search plus at most three filters; more filters go behind one “Filters” Select or Menu. Each Select has no label and shows its current choice as “Sort by: Date Updated”, in the placeholder style (decided 18 Nov). Search fills up to filterBar.searchMaxWidth (440); each Select is filterBar.filterWidth (200). Turn search off (hasSearch) only when the list is short.

Code: &lt;FilterBar search={{ placeholder, value, onChange }}&gt;{filters}&lt;/FilterBar&gt;. Wrap it in role="search"; the search is &lt;input type="search"&gt; with an aria-label naming the list (“Search pillars”), filters as you type (debounced) and shows the clear button when filled. Announce the result count with aria-live="polite".

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Search width | 435, fixed | Fills, up to filterBar.searchMaxWidth (440) | Grows on narrow screens and never gets wider than 440. |
| Select width | 180 and 173 | filterBar.filterWidth (200) for every Select | One width; fits the longest Insights label. |
| Select text | 12 Regular, dark | 14, placeholder style (text.placeholder) | Select text size; placeholder kept as decided 18 Nov. |
| Height | 40 | control.height.lg (40) | Same. |
| Gap | 16 | space.md | Same. |
| Container | Own white panel (Pillar Library) or the table panel | Panel compact or DataPanel | The bar itself has no background. |

## Anatomy

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=410-2274).*

1  search (hasSearch, exposed): TextInput iconInside lg, no label, fills up to filterBar.searchMaxWidth  
2  filters slot: Select lg, no label, filterBar.filterWidth each, gap space.md  
3  row: space between, gap space.md, height control.height.lg

## Properties

| Figma | Code | Values |
|---|---|---|
| dir (variant) | follows the page dir | ltr · rtl (Figma only) |
| hasSearch | search | true · false |
| search (exposed TextInput) | search.placeholder · value · onChange | “Search…” |
| filters (slot) | children | Select[] (max 3) |

## Do / Don't

### Do

*Example (Panel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=410-2345).*

Search plus two filters, in a compact Panel above the list. Users read the row in one glance and know what narrows the results.

### Don't

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=410-2388).*

Don't put page actions like “Create New Pillar” in the FilterBar. They belong in the PageHeader, where every page puts its main action.

## Filters button + Drawer

Filters button + Drawer (26 Nov)

More than 3 filters → put one “Filters” button in the filters slot instead of the Selects: Button secondary lg, funnel icon, label “Filters” + active count (“Filters · 2”). It opens a Drawer (end side) with the filter fields (Select / date range, label above each) and Reset (secondary) · Apply (primary) in the drawer footer. Apply updates the list and closes the drawer; Reset clears all filters. Strategy lists 1063:40702 (the reference has the button only; Alaa, 26 Nov: Drawer).

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1065-480).*

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1065-504).*

*Example (Drawer): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1059-17529).*

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1059-17467).*

*Example (Drawer): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1059-17711).*

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1059-17652).*

## layout=labelled

layout = labelled (30 Nov)

A filter card with a label above each field: bg.surface, 1px border.subtle, radius.md, no shadow, padding space.md, gap space.lg; fields fill the row and sit on the bottom edge. Use it when the filters need labels (several filters of the same kind, or values that do not name the filter): Assessment History, Strategy Elements, My Strategy Projects. Search (hasSearch) on the start; Selects in the filters slot; optional reset (hasReset = IconButton outline lg, refresh-ccw, aria-label "Reset filters") on the end. layout = inline stays the default (no labels, Selects show "Sort by: …"). Replaces the hand-built cards in ListTemplate history / historyRowMenuOpen and DetailTemplate strategyElements / strategyElementsEditor / strategyElementsEditView (LTR + RTL, 30 Nov). Code: &lt;FilterBar layout="labelled" search={…} onReset={…}&gt;{filters}&lt;/FilterBar&gt;, role="search"; each field keeps its visible &lt;label&gt;.

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1239-5964).*

*Example (FilterBar): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1239-6005).*
