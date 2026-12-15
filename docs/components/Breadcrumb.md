---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"99:9","name":"Breadcrumb · docs","page":"Breadcrumb","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=99-9"}
covers: [{"set":"Breadcrumb","id":"98:110"},{"set":"BreadcrumbItem","id":"98:91","section":"BreadcrumbItem · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:f3c87d44520b55b9"
body-hash: "sha256:74273a3a278bf840"
lint: []
---
## Overview

Breadcrumb · BreadcrumbItem

Shows where the current page sits in the hierarchy and lets users go up a level. Not a component in the old kit or Insights: built from the old kit archive frames ("Assessment Models › Model Details") and the Strategy header ("Strategies / Corporate Strategy 2026–2030").

Ancestors are links (body.md 14, text.secondary; hover text.primary + underline; focus focus.ring). The last item is the current page (bodyStrong.md 14 Medium, text.primary), not a link. Separator "›" ("‹" in RTL) in text.secondary, gap space.xs.

For a single step back, use Link with hasLeadingIcon (chevron-left): "‹ Back to Programs", as in Strategy.

Rules: show from the first meaningful level (no "Home" unless there is a home page) · current page always last · more than 4 levels: first + ellipsis + last two · the ellipsis opens a Menu with the hidden levels · RTL: order from the right; "/" needs no mirroring · code: &lt;nav aria-label="Breadcrumb"&gt; with an ordered list.

## Changes from the reference

| Area | Reference | NuLyne v1 | Why |
|---|---|---|---|
| Component | none (old kit archive frames; Strategy header text) | BreadcrumbItem + Breadcrumb | First reusable version. |
| Size | 14 (old kit archive) / 12 (Strategy) | body.md 14 (Arabic 14) | More readable; Arabic is 14 anyway. Agreed with Alaa. |
| Ancestor links | #4D4D4D Regular (old kit) / plain #637385 text (Strategy) | text.secondary #666666, hover underline | One token; works as links with a visible hover. |
| Current page | #4D4D4D Medium (old kit) / same as the rest (Strategy) | text.primary, bodyStrong.md | Old kit; the current page must stand out. |
| Separator | "›" / "→" (old kit) / "/" (Strategy) | "›" text.secondary · "‹" in RTL | Back to the old kit (Alaa, 12 Nov); Strategy's "/" dropped. Mirrored in RTL. |
| Back link | "‹ Back to Programs" 14 Regular cyan (Strategy) | Link + hasLeadingIcon (chevron-left) | Uses the existing Link; icon mirrors in RTL. |
| Focus, ellipsis, RTL | — | focus.ring · ellipsis item · dir=rtl | Added for keyboard, long paths and Arabic. |

## Anatomy

```jsx
<BreadcrumbItem type="link">Strategies</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Programs</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="current">Corporate Strategy 2026–2030</BreadcrumbItem>
<Link leadingIcon={ChevronLeft} hasTrailingIcon={false} hasLeadingIcon variant="default">Back to Programs</Link>
```

1  Link item: body.md 14, text.secondary; hover text.primary + underline; focus focus.ring  
2  Separator: "›" (RTL "‹") body.md, text.secondary; gap space.xs  
3  Current item: bodyStrong.md 14 Medium, text.primary; aria-current="page"  
4  Ellipsis (long paths): "…", opens a Menu of hidden levels  
5  Back link: Link with leading chevron-left (link.iconSize 16)

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| BreadcrumbItem · type | — (last item = current; collapsed = ellipsis) | link · current · ellipsis |
| BreadcrumbItem · state | — (hover / focus from the browser) | default · hover · focus |
| BreadcrumbItem · label / labelAr | label + href | string |
| Breadcrumb · dir | — (follows page dir) | ltr · rtl |
| — | items, maxItems (default 4) | array of {label, href} |
| Link · hasLeadingIcon + leadingIcon | icon (start) | back link: chevron-left |

## Do / Don't

### Do

```jsx
<BreadcrumbItem type="link">Strategies</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Programs</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="current">Corporate Strategy 2026–2030</BreadcrumbItem>
```

Make the last item the current page in plain text. Users see where they are, and clicking it would only reload the page.

### Don't

```jsx
<BreadcrumbItem type="link">Strategies</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Programs</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Corporate Strategy 2026–2030</BreadcrumbItem>
```

Don't make the current page a link. It looks like one more level to click, and screen readers announce a link that goes nowhere.

### Do

```jsx
<BreadcrumbItem type="link">Strategies</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="ellipsis">Strategies</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Objectives</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="current">Grow revenue 10%</BreadcrumbItem>
```

Collapse the middle when the path is longer than 4 levels. The first and last levels give enough context, and the row stays on one line.

### Don't

```jsx
<BreadcrumbItem type="link">Strategies</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Programs</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Corporate</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Pillars</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="link">Objectives</BreadcrumbItem>
```

›

```jsx
<BreadcrumbItem type="current">Grow revenue 10%</BreadcrumbItem>
```

Don't show every level of a deep path. It wraps or overflows, and users can't find the levels that matter.

## BreadcrumbItem

BreadcrumbItem: covered by this container (it has no docs container of its own). One level of a Breadcrumb. type: link (ancestor: body.md text.secondary; hover text.primary + underline; focus focus.ring) · current (bodyStrong.md text.primary, not a link, aria-current="page") · ellipsis ("…", collapsed…  
Code: &lt;BreadcrumbItem type href /&gt;
