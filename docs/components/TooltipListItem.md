---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1727:212","name":"TooltipListItem · docs","page":"Tooltip","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1727-212"}
covers: [{"set":"TooltipListItem","id":"1686:1327"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:3325b400a0e2b368"
body-hash: "sha256:8c6883f96c7edc97"
lint: []
---


## Overview

One line in a Tooltip list: status dot and label. Used when a tooltip lists the items behind a number.

&lt;TooltipListItem label="Mobile Case Status Notifications" dir="ltr" /&gt;

## Cases

*Example (Tooltip): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1727-547).*

*Example (Tooltip): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1727-563).*

| Part | Style | Notes |
|---|---|---|
| dot | 6 px · status or severity colour | Aligned to the first line. |
| label | text · body/xs · tooltip text colour | Wraps; no truncation. |

## Composition

Auto layout, horizontal, gap 8. Lives in the Tooltip list (hasList=true).

## Rules

Show up to 5 items, then '+N more'. The tooltip title states the count, e.g. '2 severe risks'.
