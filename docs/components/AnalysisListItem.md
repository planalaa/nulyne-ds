---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1606:568","name":"AnalysisListItem · docs","page":"Analysis parts","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1606-568"}
covers: [{"set":"AnalysisListItem","id":"1507:447"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:a3cffaedadae48ad"
body-hash: "sha256:64c5f4afa21aecb9"
lint: []
---


## Overview

Item in the draft/edition list (left column): code, status and performance badges, title, source line. Selected item drives the detail panel.

&lt;AnalysisListItem code title status performance source state isClosing links? /&gt;   Figma: state × isClosing × dir; code/codeAr, title/titleAr, hasSecondaryStatus, hasPerformance, hasLinks, links; status/source exposed

## Cases

```jsx
<AnalysisListItem hasPerformance code="P-01" hasSecondaryStatus title="Digital service portal" hasLinks={false} isClosing="false">P-01</AnalysisListItem>
<AnalysisListItem hasPerformance hasSecondaryStatus code="P-01" hasLinks={false} title="Digital service portal" isClosing="false">P-01</AnalysisListItem>
<AnalysisListItem code="P-01" hasPerformance hasSecondaryStatus hasLinks={false} title="Digital service portal" isClosing="true">68%</AnalysisListItem>
```

| Part | Style | Notes |
|---|---|---|
| state | default \| selected | selected: bg.infoSubtle + border.focus. |
| isClosing | boolean | Project closed in this period: warning start border, source line in warning text ("Closing analysis"). |
| code | text | P-01 / G-01 · goal. RTL: leading U+200F (codeAr "‏P-01"). |
| status / secondary status | Badge (exposed) | Status on the cut-off; Overdue as secondary. Hide status when the project was not analysed (P-11). |
| performance | Badge outline | Percent stays Latin in Arabic. |
| source | text with dot | AI-generated / AI-edited / Manual / Empty / Generating · started 14:02. |
| links | text | Goal items: related project codes. |

## Composition

Padding space.sm/space.md, gap space.2xs; top row code + badges, title bodyStrong.md, source body.xs.

List items are options in a listbox (aria-selected).

## Rules

Long source lines wrap; never truncate status.
