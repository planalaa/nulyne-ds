---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1607:1859","name":"EditionTimeline · docs","page":"EditionTimeline","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-1859"}
covers: [{"set":"EditionTimeline","id":"1516:390"},{"set":"EditionTimelineEntry","id":"1516:135","section":"EditionTimelineEntry · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:083cbce879747291"
body-hash: "sha256:4ce7aa0705fb8e74"
lint: []
---


## Overview

Explore Timeline: editions newest first on a vertical rail; each entry shows period, edition meta and its analysis cards. EditionTimelineEntry is one edition.

&lt;EditionTimeline entries /&gt;  &lt;EditionTimelineEntry type="published" | "notEnded" periodLabel periodDate editionType title meta summary content hasRailTop hasRailBottom /&gt;

## Cases

*Example (EditionTimelineEntry): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-1907).*

*Example (EditionTimelineEntry): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=2018-1571).*

*Example (EditionTimelineEntry): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=2018-1690).*

```jsx
<EditionTimelineEntry summary="1 goal · 5 related projects · 19 gaps · 16 recommendations" meta="Jul–Sep 2026 · published 6 Oct 2026 by Lina Fares" title="Q3 2026" content="[object Object]" periodLabel="Q4" hasRailBottom={false} hasRailTop editionType="QUARTERLY" periodDate="31 Dec 2026" type="notEnded">Q4</EditionTimelineEntry>
<EditionTimelineEntry summary="1 goal · 5 related projects · 19 gaps · 16 recommendations" meta="Jul–Sep 2026 · published 6 Oct 2026 by Lina Fares" periodDate="31 Dec 2026" editionType="QUARTERLY" periodLabel="Q4" hasRailTop content="[object Object]" title="Q3 2026" hasRailBottom={false} type="notEnded">يغطيه إصدار السنة</EditionTimelineEntry>
```

| Part | Style | Notes |
|---|---|---|
| type | published \| notEnded | notEnded: dashed placeholder ("Q4 2026 covered by the Year edition"). |
| rail | hasRailTop / hasRailBottom | One continuous dashed line (border.strong, dash 2/3) between markers; first entry no top, last entry no bottom. |
| marker | dot | success dot for published; outlined for not ended. |
| title / meta | text | "Q3 2026" title.md; "Jul–Sep 2026 · published 6 Oct 2026 by Lina Fares" + Open edition link (arrow-up-right icon). |
| content (slot) | AnalysisCard / compact rows | Expanded entry shows AnalysisCards; collapsed shows one compact row per goal. |
| Expand / Collapse | Button neutral sm | Per entry; "Expand all" above the timeline. |

## Composition

Date column 72 (end-aligned), rail 24, content fills. Entries gap space.lg.

Each entry is a section with a heading; Expand buttons use aria-expanded.

## Rules

Newest first.

RTL: date column and rail on the right.

## EditionTimelineEntry

EditionTimelineEntry: covered by this container (it has no docs container of its own). One edition in an EditionTimeline: period column, marker on the rail, block (title, meta, Open edition, Collapse / Expand, summary, content slot). type=notEnded: dashed marker and dashed "covered by the Year edition" box.…  
Code: &lt;EditionTimelineEntry type actions toggle isExpanded /&gt;
