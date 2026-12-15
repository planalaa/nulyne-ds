---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1757:347","name":"StrategyHouse · docs","page":"StrategyHouse","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1757-347"}
covers: [{"set":"StrategyHouse","id":"1756:703"},{"set":"GoalCell","id":"1741:7","section":"GoalCell · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:70a2cc55f4636716"
body-hash: "sha256:dea71aae7e2ba47a"
lint: []
---


## Overview

The strategy as a Greek temple: vision roof, missions, pillars, goals under each pillar, initiatives by category, enablers and values, with the level names on the start side. Names only (no status). Reference: Strategy file 7135:84329 (EN) / 7135:84580 (AR).

Code: &lt;StrategyHouse vision missions pillars={[{ name, goals }]} initiativeCategories enablers values showLevelLabels /&gt;   Figma: dir (set 1756:703); width 1632 (fills the 1728 page)

## Anatomy

levelLabels (absolute overlay, full width) + temple (1488) with 144 start padding. Temple = vertical stack, gap space.xs, each tier 32 narrower than the one above it down to the goals, then wider again (roof 1488 · missions 1456 · pillars 1424 · goals 1392 · initiatives 1424 · enablers 1456 · values 1488). Goal columns are as tall as the tallest one. Tiers are composed from tokens, not components (H2 B, H4 A).

| Tier | Built from | Notes |
|---|---|---|
| vision | VisionRoof, hasOverline / hasMeta off | Full temple width (1488), 200 high. |
| missions · enablers | band bg.brandSubtle (padding / gap space.xs, radius.sm) + tiles bg.surface, 1 px border.default, body.md | Tiles share the width equally and the tallest height. |
| pillars | band bg.brandSubtle (padding space.md) + tiles bg.brand, bodyStrong.sm text.onPrimary | 8 tiles; columns below align to them. |
| goals | GoalColumn per pillar (gap space.md) | Columns stretch to the tallest; goals stack from the top. |
| initiatives | band + 4 categories (icon 16 + bodyStrong.sm) with 1 px border.default dividers; tiles bg.surface, body.xs, side padding space.xs, 3 + 2 per row | Matches the reference: 3 + 2 per row at 1424 wide. |
| values | band bg.brand + tiles bg.brandHover, bodyStrong.sm text.onPrimary | Base of the temple, full width. |
| level labels | LevelLabel per tier, centred on the tier. Leader line (border.default) runs from the label to 8 px before its tier's edge; Vision stops at the roof base + 48. | Icons: eye, flag, landmark, goal, rocket, wrench, heart. |

## Properties

Figma property → code prop (from the component registry):  
• tiers as data: vision, missions, pillars: { label, goals }[], initiatives: { title, icon, items }[], enablers, values, levels (tier names)

## Do / Don't

Pillar tiles and goal columns share the same columns (8 × 129, gap 16). RTL: labels on the right, every tier mirrored (first pillar on the right), Arabic copy as the reference AR frame. In code: nested lists (pillar → goals), each tier a &lt;section&gt; with a heading; the drawing is decorative.

## GoalCell

GoalCell: covered by this container (it has no docs container of its own). One goal name in a GoalColumn: body.xs text.primary, centred, padding space.sm, 1px border.subtle on top (the first cell in a column hides it).  
Code: &lt;GoalCell&gt;Goal name&lt;/GoalCell&gt;
