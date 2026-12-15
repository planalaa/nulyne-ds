---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1403:1567","name":"RatingDisplay · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-1567"}
covers: [{"set":"RatingDisplay","id":"1386:1859"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:b35355129ff9ae77"
body-hash: "sha256:53afd4b8d7a4fd5c"
lint: []
---


## Overview

Read-only 1–5 rating: five dots filled to the value, plus “N / 5”. Used for Priority, Impact and Effort in previews (DetailItem valueType=rating).

API: value: 0–5 (variant) · showValue (BOOLEAN) · dir.  
Code: &lt;RatingDisplay value showValue label /&gt;

## Cases

```jsx
<RatingDisplay showValue value="5">5 / 5</RatingDisplay>
<RatingDisplay showValue value="3">3 / 5</RatingDisplay>
<RatingDisplay showValue value="4">4 / 5</RatingDisplay>
```

| Part | Style | Notes |
|---|---|---|
| Dots | 5 × 12 circles · gap space.2xs · filled bg.primary · empty border.default | Fill from the start side |
| Value | bodyStrong.sm text.primary · “N / 5” | Western digits (scores keep their digits) |

## Composition

Auto layout, horizontal, gap space.sm. RTL: dots fill from the right, value on the left.

A11y: role=img with aria-label “Priority 4 out of 5”; dots are decorative.

## Rules

Read-only. For input use Select (1–5) or a rating control.

Added 1 Dec 2026 (G13).
