---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1657:1035","name":"ChangeLine · docs","page":"Activity & RACI","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1657-1035"}
covers: [{"set":"ChangeLine","id":"1622:724"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:340e094080f1bda4"
body-hash: "sha256:0e3e7cce996840bb"
lint: []
---


## Overview

One changed field in a history row: label, old value → new value. Lines sit in the changes slot of ActivityItem type=change (status, budget and KPI history in the Project workspace).

&lt;ChangeLine label oldValue? newValue tone? /&gt;   Figma: ChangeLine (tone=neutral | muted, hasOldValue, dir). label, oldValue, newValue + Ar.

## Cases

```jsx
<ChangeLine hasOldValue newValue="At Risk" oldValue="On Track" tone="neutral">Project Status:</ChangeLine>
<ChangeLine hasOldValue newValue="At Risk" oldValue="On Track" tone="muted">Project Status:</ChangeLine>
<ChangeLine newValue="At Risk" oldValue="On Track" hasOldValue tone="neutral">Project Status:</ChangeLine>
<ChangeLine newValue="At Risk" oldValue="On Track" hasOldValue tone="muted">Project Status:</ChangeLine>
```

| Part | Style | Notes |
|---|---|---|
| label | body.md · text.primary | Field name with a colon ("Actual Spent:"). Muted lines drop the colon ("Utilization"). |
| oldValue → arrow | body.md · text.primary | hasOldValue=false hides both (first value set). |
| newValue | bodyStrong.md · text.primary | The value after the change. |
| tone=muted (7 Dec) | body.md · text.secondary, no emphasis | Derived values that follow other fields (Utilization, Variance). |
| RTL | dir=rtl | Arrow points left (←); Arabic labels; amounts "28,000 درهم". |

## Composition

Auto layout, horizontal, gap 4, hug. In a history row, group lines in changeGroup frames (horizontal, wrap, gap 8 / 4) with a "•" separator (body.md, text.secondary) between lines.

Budget history order: Actual Spent • Forecast Cost / Estimated Budget • Allocated Budget / Actual Budget / Utilization • Variance (muted). RTL rows don't wrap: one frame per line.

## Rules

Code: the arrow is decorative (aria-hidden); screen readers read "changed from X to Y".

Don't colour the new value by direction; the row badge carries the type (Update · Value change, System).
