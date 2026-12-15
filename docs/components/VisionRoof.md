---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1739:1974","name":"VisionRoof · docs","page":"VisionRoof","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1739-1974"}
covers: [{"set":"VisionRoof","id":"1739:1973"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:532550b2ffee4dc4"
body-hash: "sha256:34d8000cd8253ac7"
lint: []
---


## Overview

Navy pediment with the strategy vision, on top of Strategy Campus and the Strategy House. The triangle scales with its container.

Code: &lt;VisionRoof overline="Strategy vision" vision period="2023 → 2027" counts="8 pillars · 32 goals · 20 initiatives · 40 projects" /&gt;   Figma: dir; overline, vision, period, counts (+Ar); hasOverline, hasMeta

## Anatomy

Frame with the pediment vector (scale constraints) and a centred content stack anchored to the bottom (24 from the base). Content: overline, vision, meta (period, counts), gap space.xs.

| Part | Style | Notes |
|---|---|---|
| pediment | vector · bg.brand | Isosceles triangle; scales with the instance (Campus 1392 × 280, House 1488 × 200). |
| overline | label.sm · text.inverse | Optional (hasOverline). House: off. |
| vision | heading.sm · text.inverse | Centred, max 560 wide, wraps to 2–3 lines. |
| meta | period title.sm + counts body.sm · text.inverse | Optional (hasMeta). RTL: Latin digits, arrow ←, "،" separator. |

## Properties

Figma property → code prop (from the component registry):  
• hasOverline + overline → overline  
• vision → vision  
• hasMeta + period / counts → period, counts

## Do / Don't

One per page, full content width. The vision is the strategy's own text (no truncation). Decorative shape: in code render the triangle with CSS clip-path or SVG, aria-hidden; the vision is a &lt;blockquote&gt; or a heading.
