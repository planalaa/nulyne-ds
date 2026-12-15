---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1742:2201","name":"LevelLabel · docs","page":"StrategyHouse","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1742-2201"}
covers: [{"set":"LevelLabel","id":"1741:46"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:3b8b7a8a37792745"
body-hash: "sha256:f2068abd4d82a07c"
lint: []
---


## Overview

Names one tier of the Strategy House (Vision, Missions, Pillars, Goals, Initiatives, Enablers, Values) on the start side, with a leader line to the tier.

Code: &lt;LevelLabel icon={&lt;Target /&gt;} label="Goals" /&gt;   Figma: dir; label (+Ar); icon (FeaturedIcon brand, exposed — swap the icon)

## Anatomy

Auto layout, horizontal, gap space.sm; the leader grows. RTL: icon on the right, leader to the left.

| Part | Style | Notes |
|---|---|---|
| icon | FeaturedIcon · tone=brand | One icon per level: eye (Vision), flag (Missions), landmark (Pillars), target (Goals), rocket (Initiatives), wrench (Enablers), heart (Values). |
| label | bodyStrong.md · text.primary | Level name. |
| leader | 1 px · border.subtle | Fills to the tier; centred on the tier's vertical middle. |

## Properties

Figma property → code prop (from the component registry):  
• label → label  
• icon swap → icon

## Do / Don't

Part of StrategyHouse (hasLevelLabels). Decorative in code: the tiers carry their own headings for screen readers; the label column can be aria-hidden if the tiers are labelled.
