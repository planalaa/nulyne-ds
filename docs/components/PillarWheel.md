---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1742:1639","name":"PillarWheel · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1742-1639"}
covers: [{"set":"PillarWheel","id":"1740:1365"},{"set":"PillarWheelPoint","id":"1740:1266","section":"PillarWheelPoint · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:cccf147b452892ad"
body-hash: "sha256:f95640a20892054b"
lint: []
---


## Overview

Pillar health wheel: each pillar as a status-coloured dot with its value, around a hub with the overall value; the needle points up to the VisionRoof. Points are PillarWheelPoint.

Code: &lt;PillarWheel value="72%" label="Pillar health" pillars={[{ label, value, status }]} /&gt;   Figma: dir; value, label (+Ar), hasLegend; points = PillarWheelPoint instances (tone × side × dir; label, value +Ar)

## Cases

```jsx
<PillarWheel hasLegend value="72%">Pillar health</PillarWheel>
<PillarWheel value="72%" hasLegend>Pillar health</PillarWheel>
```

| Part | Style | Notes |
|---|---|---|
| ring | 320 · bg.surfaceSunken | Points sit on the ring: start −67.5°, step 45° clockwise (counter-clockwise in RTL); 4–8 pillars. |
| point | PillarWheelPoint | Dot 64 in bg.progressSuccess / Warning / Error with a 3 px bg.surface ring; value label.md (text.onPrimary; text.primary on warning); label body.md, max 140, on the outer side (side=start \| end). |
| hub | 132 · bg.surface | value heading.sm text.primary + label body.sm text.secondary. |
| needle | bg.brand | Decorative, points to the vision above. |
| legend | dot 8 + body.sm text.secondary | On track ≥ 70% · At risk 50–69% · Off track &lt; 50% (thresholds to confirm with product). |

## Composition

Fixed 696 × 480 canvas; points absolutely positioned. Positions are computed in code from the pillar count.

## Rules

Status comes from the value thresholds; colour is never the only signal (value printed in the dot, legend below). A11y: render as a list of pillars with value and status (visually the wheel is aria-hidden).

## PillarWheelPoint

PillarWheelPoint: covered by this container (it has no docs container of its own). One pillar on PillarWheel: status dot 64 (bg.progressSuccess / Warning / Error, 3px bg.surface ring) with the value (Latin digits) and the pillar label (max 140) on the outer side. side=start = label before the dot (left half in LTR). Position comes from the pillar's index, not its value.  
Code: &lt;PillarWheelPoint label value tone side /&gt;
