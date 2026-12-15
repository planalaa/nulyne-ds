---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"157:33","name":"Empty state · docs","page":"Empty state","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=157-33"}
covers: [{"set":"EmptyState","id":"156:792","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:76bab51cc22d2c02"
body-hash: "sha256:ced471326e312cbe"
lint: []
---
## Overview

EmptyState

Shown when a list, table, chart or page has no data yet, or a search / filter returns nothing. It tells users why the area is empty and what to do next.

Anatomy: FeaturedIcon (tone brand) · title title.sm · description body.md text.secondary · optional primary Button. surface=plain sits inside an existing card or table; surface=bordered (dashed border.subtle, radius.md) stands alone on a page.

Rules: one empty state per area · say what is missing, not "No data" · one action at most, and only if the user can fix it (no action for "No results" — offer "Clear filters" as a secondary/link instead) · use our main action (Button primary), not a navy or custom button · keep the description to one or two lines · code: role="status" is not needed; it is static content.

## Changes from the reference

| Area | Reference | NuLyne v1 | Why |
|---|---|---|---|
| Component | Insights and the old kit have no empty state; Strategy has one with a navy button | New, built from our tokens | Needed by tables, lists and charts across all products. |
| Action | Strategy: navy custom button | Button variant=primary size=md | Alaa (12 Nov): use our main action; Strategy styling is not the reference. |
| Icon | Strategy: illustration | FeaturedIcon tone=brand, any Lucide icon | Reuses an existing component; no illustration set exists yet. |

## Anatomy

```jsx
<EmptyState hasAction description="Create your first assessment to start measuring maturity." title="No assessments yet" surface="bordered">No assessments yet</EmptyState>
```

1  Container: plain, or dashed border.subtle 2px + bg.surface + radius.md  
   padding space.2xl / space.lg · gap space.md · width fills the area (480 shown)  
2  FeaturedIcon: tone=brand, icon swappable  
3  Title: title.sm text.primary, centred  
4  Description: body.md text.secondary, centred, gap space.xs  
5  Action: Button primary md (hasAction)

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| surface | surface | plain · bordered |
| title / titleAr | title | string |
| description / descriptionAr | description | string |
| hasAction (+ exposed Button props) | action (Button props) | boolean |
| featuredIcon · icon | icon | Lucide icon name |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<EmptyState hasAction description="Create your first assessment to start measuring maturity." title="No assessments yet" surface="plain">No assessments yet</EmptyState>
```

Say what is missing and give the one action that fills it. Users know why the area is empty and how to move on.

### Don't

```jsx
<EmptyState hasAction description="There is nothing to show." title="No data" surface="plain">No data</EmptyState>
```

Don't write "No data". It doesn't say what is missing or what to do, so users think the page is broken.
