---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1463:14","name":"AlertList · docs","page":"AlertList","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1463-14"}
covers: [{"set":"AlertItem","id":"1441:1903","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:ac9fd4181f1ed9ca"
body-hash: "sha256:fa6fd13f02e5795b"
lint: []
---


## Overview

Management alerts on a dashboard: a short list of items that need attention (late projects, KPIs below target, blocking dependencies). Put the AlertItems inside a Panel compact whose title names the list ("Management alerts") and whose description says what is checked. Source: Strategy › Dashboard › Overview (4930:84482).

Code: &lt;AlertItem tone="error" | "warning" | "info" title description hasDivider /&gt;   Figma: AlertItem tone × dir; title / titleAr, description / descriptionAr, hasDescription, hasDivider

## Cases

```jsx
<AlertItem hasDivider hasDescription description="Impacts Goal G04 and two digital milestones" title="Project P12 is 47 days behind baseline" tone="error">Project P12 is 47 days behind baseline</AlertItem>
<AlertItem hasDivider hasDescription description="Impacts Goal G04 and two digital milestones" title="Project P12 is 47 days behind baseline" tone="warning">Project P12 is 47 days behind baseline</AlertItem>
<AlertItem hasDivider hasDescription description="Impacts Goal G04 and two digital milestones" title="Project P12 is 47 days behind baseline" tone="info">المشروع P12 متأخر 47 يومًا عن خط الأساس</AlertItem>
```

| Part | Style | Notes |
|---|---|---|
| tone | error \| warning \| info | Start bar colour: border.error / border.warning / border.info, width borderWidth.accent (4), radius.xs. |
| title / titleAr | text | bodyStrong.md text.primary (Arabic font/ar/bodyStrong/md). |
| description / descriptionAr | text | body.xs text.secondary (Arabic body.md, min 14). Reference 9px raised to 12. |
| hasDescription | boolean | Hide the second line. |
| hasDivider | boolean | border.subtle line under the row. Off on the last row. |
| Changes from the reference | — | Reference typos fixed ("wdigital", "30 Sip", double spaces); 9px description → body.xs; raw colours → tokens. |

## Composition

Row: start bar + text column (gap space.sm, padding-block space.sm, centred). Rows stack with no gap; the divider separates them. The list sits in Panel compact (title + description). RTL: the bar moves to the right edge, text right-aligned.

A11y: render as &lt;ul&gt; inside the Panel &lt;section&gt;; each item &lt;li&gt;. Colour is not the only signal: the title states the problem. If an item links to the record, make the title a link. Use role="alert" only for live, newly raised alerts, not for this static list.

## Rules

Use for dashboard summaries of issues. For a page-level message use Alert; for a status in a table use Badge.

Keep titles to one line and specific ("Project P12 is 47 days behind baseline").

error = blocking or overdue; warning = at risk / below target; info = notice.

No actions or dismiss button inside the item; the Panel can hold a "View all" action.
