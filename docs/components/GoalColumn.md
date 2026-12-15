---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1742:1967","name":"GoalColumn · docs","page":"StrategyHouse","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1742-1967"}
covers: [{"set":"GoalColumn","id":"1741:32"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:f23aebddcfc65dc4"
body-hash: "sha256:10ad44cb352e2c85"
lint: []
---


## Overview

A column of the Strategy House: the goals under one pillar, between a navy capital and base. The goals slot holds GoalCell instances.

Code: &lt;GoalColumn goals={["Establish secure and trusted data foundations", …]} /&gt;   Figma: dir; goals (slot of GoalCell: text +Ar)

## Anatomy

Auto layout, vertical, centred. One column per pillar, gap space.md; columns in a row share the tallest height (CSS grid align-items: stretch, slot grows).

| Part | Style | Notes |
|---|---|---|
| capital / base | 8 high · bg.brand | Full column width (160, the pillar tile width). |
| goals (slot) | bg.surface, 144 wide (inset space.xs each side) | Stack of GoalCell; grows with the number of goals. |
| GoalCell | body.xs · text.primary · padding space.sm | Centred; 1 px border.subtle on top except the first cell. |

## Properties

Figma property → code prop (from the component registry):  
• goals slot → children (GoalCells)  
• (code) label names the list

## Do / Don't

Names only (no status), as the reference. Order goals as the strategy lists them. In code: &lt;ul&gt; per pillar, labelled by the pillar name.
