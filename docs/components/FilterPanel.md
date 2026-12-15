---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1608:935","name":"FilterPanel · docs","page":"FilterPanel","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1608-935"}
covers: [{"set":"FilterPanel","id":"1520:678"},{"set":"FilterGroup","id":"1520:23","section":"FilterGroup · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:1cb45a9e3e967fdd"
body-hash: "sha256:a4a525b0eb538825"
lint: []
---


## Overview

Explore filters: search + Hide filters, three FilterGroups (What / When / Refine) and a SHOWING row of removable chips. FilterGroup is one column with an icon header.

&lt;FilterPanel isExpanded search groups chips onClearAll /&gt;  &lt;FilterGroup icon title summary fields /&gt;

## Cases

*Example (FilterPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1608-983).*

*Example (FilterPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1608-1173).*

| Part | Style | Notes |
|---|---|---|
| isExpanded | true \| false | false: search + "Show filters" only, chips row stays. |
| groups (slot) | FilterGroup × 3 | Each: icon tile, title, live summary ("Goal G-02 + 5 related projects"), fields (ButtonGroup, Select, Toggle + helper). |
| chips (slot) | Tag removable | "SHOWING" label + chips + Clear all link; SHOWING aligns to the start (right in RTL). |
| UX note (S9) | — | Option B (labelled FilterBar + "Filters" Drawer, the 26 Nov rule for more than 3 filters) is the better UX. FilterPanel is kept only to match the Strategy reference; prefer B for new screens. |

## Composition

Card bg.surface, border.subtle, radius.md; search row; groups in columns separated by border.subtle; chips row bg.surfaceSunken.

Group headings label their fields; chips have "Remove filter: …" labels.

## Rules

Do not reuse outside Explore without a design review (see S9 note).

## FilterGroup

FilterGroup: covered by this container (it has no docs container of its own). One column of a FilterPanel: icon (bg.infoSubtle), title, live summary of what is selected (body.xs), fields slot (ButtonGroup, Select, Toggle…).  
Code: &lt;FilterGroup icon title summary /&gt;
