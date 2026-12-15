---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"413:3764","name":"DataPanel · docs","page":"DataPanel","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=413-3764"}
covers: [{"set":"DataPanel","id":"399:2764"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:55045d53d95cb65a"
body-hash: "sha256:b85d6d3eb2ee2b96"
lint: []
---
## Overview

DataPanel: a list of records on a page. A compact Panel with an optional title, a FilterBar, a Table and Pagination on the end side. content=empty swaps the table and pagination for an EmptyState.

When to use: records users compare, sort, select or act on row by row: users, assessment history, programs, strategies (Insights Assessments History and Roles and Permissions; Strategy Contribution Programs and Strategies’ List). Always full width (span 12).

When not to use: items users browse visually and open one at a time: CardGrid. A short list (under four rows) with no actions: a plain list inside a Panel. Key–value details of one record: a Panel with FactCards.

Rules: show the title only when the page has more than one section (Dashboard “Assessments History”). Turn it off when the PageHeader already names the table (Roles and Permissions, decided 18 Nov). The FilterBar stays visible in the empty state, so users can clear what hid the results. Pagination sits under the table on the end side. The empty state offers an action only when users can create the record.

Code: &lt;section aria-labelledby&gt; (or aria-label when there is no title) → FilterBar (role="search") → a real &lt;table&gt; → &lt;nav aria-label="Pagination"&gt;. When search, filters or sorting change the rows, announce the new count with aria-live="polite" (“12 results”). Table rules (Title Case headers, dd / mm / yyyy dates, actions last) are on the Table page; the RACI assignment matrix is a Table pattern on the Activity & RACI page.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Header | Dashboard: title and search in one row, no Selects. Roles and Permissions: search only, no title | Optional title above a full FilterBar | One layout; the title is off when the PageHeader names the table (decided 18 Nov). |
| Container | White, radius 8, padding 16, shadow | Panel density=compact | Same values, now a component. |
| Empty state | Not designed | EmptyState (plain); FilterBar kept | Users can clear the filters that emptied the table. |
| Table | Old kit Table cells | TableHeaderCell + TableCell | See the Table page. |
| Pagination | Right-aligned, no current page | Pagination on the end side, current page marked | See the Pagination page. |

## Anatomy

*Example (DataPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=413-3832).*

1  panel (exposed Panel, density=compact): title on or off (hasHeader), no description  
2  filterBar: FilterBar, full width  
3  table: TableHeaderCell + TableCell rows, border.default, square corners  
4  paginationRow: Pagination on the end side  
5  content=empty: EmptyState (plain) centred, padding space.xl above and below, instead of 3 and 4  
The panel’s content is a slot: edit the table rows and the FilterBar directly inside it.

## Properties

| Figma | Code | Values |
|---|---|---|
| content (variant) | rows.length &gt; 0 | table · empty |
| dir (variant) | follows the page dir | ltr · rtl (Figma only) |
| panel (exposed Panel) | title · density | hasHeader, title, density |
| FilterBar, table, Pagination (in the slot) | children | edit directly in the slot |

## Do / Don't

### Do

*Example (DataPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=413-4053).*

Turn the title off when the PageHeader already names the table (Roles and Permissions). The FilterBar then sits at the top of the panel.

### Don't

*Example (DataPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=413-4235).*

Don't hide the FilterBar when a search or filter returns nothing. Users need it to see and clear what emptied the table.
