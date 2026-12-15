---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1606:357","name":"PeriodChip · docs","page":"Analysis parts","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1606-357"}
covers: [{"set":"PeriodChip","id":"1507:75"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:8e74c737d57eecd0"
body-hash: "sha256:df2e18cbc88d896a"
lint: []
---


## Overview

One period cell in the CoverageGrid (month, quarter or year) showing whether its edition is published, due, missing, not required, not ended or outside the strategy.

&lt;PeriodChip status label date hasDraft hasCount count /&gt;   Figma: PeriodChip status × dir; label/labelAr, date/dateAr, hasDraft, hasCount, count/countAr

## Cases

```jsx
<PeriodChip date="31 Jan" hasCount={false} hasDraft={false} status="published">Jan</PeriodChip>
<PeriodChip hasCount hasDraft={false} count="1" date="30 Sep" status="due">Q3</PeriodChip>
<PeriodChip date="31 Jan" hasCount={false} hasDraft={false} status="missing">Jan</PeriodChip>
```

| Part | Style | Notes |
|---|---|---|
| status | published \| due \| missing \| notRequired \| notEnded \| outside | published bg.successSubtle; due bg.warningSubtle + border.warning (current period); missing bg.errorSubtle; notRequired bg.surfaceSunken; notEnded and outside are outlined (outside dashed, text.disabled). |
| label | text | Month, Q1–Q3 or Year. RTL: ر1 / ر2 / ر3, Arabic month names. |
| date | text | Cut-off date ("31 Mar"). Hidden for notEnded / outside. |
| hasDraft | boolean | Accent dot at the top end: a draft exists for this period. |
| hasCount / count | boolean / text | Small count badge (other editors' drafts). |

## Composition

Fixed height, fills its grid column. Label bodyStrong.xs, date body.xs. Selected/current period uses border.warning.

Each chip is a button with aria-label "Q3 2026, due 7 Oct 2026, your draft exists". Status is never colour-only: the date line or label carries the state ("Missing").

## Rules

Use only inside CoverageGrid.

Tooltip on hover explains the state (documented in the scan doc, tooltips frame 7108:95324).
