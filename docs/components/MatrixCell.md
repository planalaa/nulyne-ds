---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1606:502","name":"MatrixCell · docs","page":"Analysis parts","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1606-502"}
covers: [{"set":"MatrixCell","id":"1507:203"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:a7242cba03242f23"
body-hash: "sha256:6d999b2430c4da1a"
lint: []
---


## Overview

One cell of the Explore Matrix: status of a goal or project at one edition, with its gap and recommendation counts.

&lt;MatrixCell tone state label caption /&gt;   Figma: MatrixCell tone × state × dir; label/labelAr, caption/captionAr

## Cases

```jsx
<MatrixCell caption="3 gaps · 2 recs" tone="success">On track</MatrixCell>
<MatrixCell caption="5 gaps · 4 recs" tone="warning">At risk</MatrixCell>
<MatrixCell caption="3 gaps · 2 recs" tone="empty">On track</MatrixCell>
```

| Part | Style | Notes |
|---|---|---|
| tone | success \| warning \| error \| accent \| neutral \| info \| empty | Status on that edition's cut-off. empty (7 Dec): no analysis in that edition, shows "—" and no caption. |
| state | default \| faded \| selected | faded: does not match the status filters (opacity). selected: opens the side panel (border.focus). |
| label / caption | text | Status name; "5 gaps · 4 recs". Arabic uses "،" not "·". |

## Composition

Fills its column; padding space.xs; radius.sm; subtle tone background.

Button with aria-label "P-04, Q3 2026, on hold, 4 gaps, 4 recommendations". Selected uses aria-pressed.

## Rules

Selecting a cell opens the analysis side panel (case documented: Matrix · cell selected, 6949:49457).
