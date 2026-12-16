---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"148:17","name":"Pagination · docs","page":"Pagination","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=148-17"}
covers: [{"set":"Pagination","id":"147:94"},{"set":"PaginationItem","id":"147:63","section":"PaginationItem · covered here"}]
status: "stable"
exported: "2026-12-16"
source-hash: "sha256:0a255f6e40227ee3"
body-hash: "sha256:a9de8722259571f7"
lint: []
---
## Overview

Pagination · PaginationItem

Page navigation under tables and card lists. Rebuilt from the Insights / Strategy "Nav – pagination2 → List" (263 uses, all identical): Previous · page numbers · Next, connected segments, right-aligned under the list.

PaginationItem: height control.height.md, min width = height, padding space.sm, body.md text.primary, border.subtle (shared borders), radius.md (8, as in Insights) on the outer corners. States: default · hover · selected (current page, bg.brand + text.onPrimary) · focus · disabled.

Rules: always show the current page as selected · disable Previous on page 1 and Next on the last page (keep them visible) · more than 7 pages: 1 2 3 … last, with the current page and its neighbours always shown · the ellipsis is not clickable · RTL: Previous on the right and the order mirrored · code: &lt;nav aria-label="Pagination"&gt;, aria-current="page" on the current page.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Current page | none (all items look the same) | state=selected: bg.brand + text.onPrimary | Users must see where they are (Alaa). |
| Hover | — | bg.surfaceSunken | Added (Alaa). |
| Disabled ends | — | state=disabled (text.disabled) for Previous / Next | Added (Alaa). |
| Ellipsis | — | "…" middle item | Added for long lists (Alaa). |
| Border | #ECF3FB | border.subtle #D9D9D9 | Follows border.subtle (gray/150, #D9D9D9) by decision 16 Dec; #ECF3FB was merged into border.subtle. |
| Height and text | 34, padding 12 / 6, 13 Regular #212B37 | control.height.md 36, padding space.sm, body.md 14, text.primary | Shared height token; nearest text style. |
| Focus, RTL | — | focus.ring · dir=rtl | Added for keyboard and Arabic. |

## Anatomy

```jsx
<Pagination>Previous</Pagination>
```

1  Previous (position start): disabled on page 1  
2  Page number (middle): current page selected  
3  Ellipsis (middle, "…"): not clickable  
4  Next (position end): disabled on the last page  
5  Item: control.height.md, padding space.sm, body.md, border.subtle, radius.sm on outer corners

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| PaginationItem · position | — (from order) | start · middle · end |
| PaginationItem · state | current page, disabled; hover / focus from the browser | default · hover · selected · focus · disabled |
| PaginationItem · label / labelAr | page number or Previous / Next | string |
| Pagination · dir | — (follows page dir) | ltr · rtl |
| — | page, pageCount, onPageChange | numbers, fn |

## Do / Don't

### Do

```jsx
<PaginationItem position="start" isDisabled>Previous</PaginationItem>
<PaginationItem position="middle">1</PaginationItem>
<PaginationItem position="middle">2</PaginationItem>
<PaginationItem position="middle">3</PaginationItem>
<PaginationItem position="end">Next</PaginationItem>
```

Mark the current page and disable Previous on page 1. Users know where they are and what they can do.

### Don't

```jsx
<PaginationItem position="start">Previous</PaginationItem>
<PaginationItem position="middle">1</PaginationItem>
<PaginationItem position="middle">2</PaginationItem>
<PaginationItem position="middle">3</PaginationItem>
<PaginationItem position="end">Next</PaginationItem>
```

Don't leave every item looking the same. Users can't tell which page is open, and Previous looks clickable on page 1.

### Do

```jsx
<PaginationItem position="start">Previous</PaginationItem>
<PaginationItem position="middle">1</PaginationItem>
<PaginationItem position="middle">…</PaginationItem>
<PaginationItem position="middle">6</PaginationItem>
<PaginationItem position="middle">7</PaginationItem>
<PaginationItem position="middle">…</PaginationItem>
<PaginationItem position="middle">20</PaginationItem>
<PaginationItem position="end">Next</PaginationItem>
```

For long lists, show the first, last and current pages with an ellipsis. The row stays short and the context is kept.

### Don't

```jsx
<PaginationItem position="start">Previous</PaginationItem>
<PaginationItem position="middle">1</PaginationItem>
<PaginationItem position="middle">2</PaginationItem>
<PaginationItem position="middle">3</PaginationItem>
<PaginationItem position="middle">4</PaginationItem>
<PaginationItem position="middle">5</PaginationItem>
<PaginationItem position="middle">6</PaginationItem>
<PaginationItem position="middle">7</PaginationItem>
<PaginationItem position="middle">8</PaginationItem>
<PaginationItem position="middle">9</PaginationItem>
<PaginationItem position="end">Next</PaginationItem>
```

Don't show every page number. The row overflows on small screens and the current page gets lost.

## PaginationItem

PaginationItem: covered by this container (it has no docs container of its own). One segment of Pagination (Insights "Nav – pagination2 → List"). position: start (Previous) · middle (page numbers, ellipsis) · end (Next); logical, so start is on the right in RTL. Height control.height.md, min width =…  
Code: &lt;PaginationItem isSelected disabled /&gt;
