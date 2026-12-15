---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:3666","name":"SummaryPanel · docs","page":"SummaryPanel","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-3666"}
covers: [{"set":"SummaryPanel","id":"1690:243"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:cd4124665cea634b"
body-hash: "sha256:efd58fbafc995628"
lint: []
---


## Overview

Panel for one headline metric: title, description, status badge, big value, a visual and an optional footer.

Code: &lt;SummaryPanel title="Data freshness" description="Share of KPIs updated on schedule" value="78%" hasBadge visual="progress" dir="ltr"&gt;{footer}&lt;/SummaryPanel&gt;

## Cases

*Example (SummaryPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-3876).*

*Example (SummaryPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-3914).*

| Part | Style | Notes |
|---|---|---|
| header | title + description | Panel header, same as Panel. |
| statusBadge | Badge | States the status in words, e.g. '16 KPIs need an update'. |
| value | text · display/md · text/primary | Percentages stay Latin in RTL. |
| visual | ProgressBar or StatusBar | Shows the same number as the value. |
| footer (slot) | StatusLegendItem / stats | Optional breakdown. |

## Composition

Auto layout, vertical: header, then body (value, visual, footer). Fills the column height in summary rows.

## Rules

One metric per panel. For a compact value + meter card (Performance KPI summary) use Panel with a value and meter row.
