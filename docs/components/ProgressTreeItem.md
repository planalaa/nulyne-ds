---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1368:32498","name":"ProgressTreeItem · docs","page":"ProgressTree","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1368-32498"}
covers: [{"set":"ProgressTreeItem","id":"1355:209"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:f66c78b734ed976c"
body-hash: "sha256:1abbb23a00458d05"
lint: []
---


## Overview

One row of the Strategy Performance tree (Goal → Initiative → Project). It shows the title, codes or meta, a status for projects, and a progress bar with its value. An expanded goal holds its rows in the children slot.

API: level (goal | initiative | project), isExpanded (goal, initiative), dir · title/titleAr · meta/metaAr + hasMeta · description/descriptionAr + hasDescription (goal) · value/valueAr · hasCodes (goal codes Badge, exposed) · hasStatus (project status Badge, exposed) · progressBar (exposed ProgressBar sm, 10% steps) · children (SLOT, expanded goal).  
Code: &lt;ProgressTreeItem level isExpanded title codes meta description status progress /&gt;

## Anatomy

Auto layout, vertical; header row horizontal. Order: Goals → Initiatives → Projects. Projects follow their initiative in the goal’s children slot (flat list; the indent shows the level). RTL: header order reversed; start border, start padding and indent move to the right; the collapsed chevron points left.

A11y: the tree is role=tree, each row role=treeitem with aria-level 1–3 and aria-expanded on goals and initiatives; the bar is role=progressbar with aria-valuenow.

| Part | Style | Notes |
|---|---|---|
| Goal | Collapsed bg.surfaceSunken; expanded bg.surface · border.default 1 + start border borderWidth.accent · radius.md · padding start/end space.lg, y space.md (expanded space.lg) | Expanded wraps its rows in the children slot (gap space.sm) |
| Initiative | bg.primarySubtle · start border.info borderWidth.accent · radius.sm · padding start space.xl | Title bodyStrong.lg text.onPrimarySubtle; meta = budget |
| Project | Indented space.xl; surface bg.surface · border.subtle start borderWidth.strong + bottom 1 · radius.sm · padding start space.md | Status Badge subtle: success / warning / error |
| Header | chevron 20 (goal, initiative) · title (goal title.md, initiative bodyStrong.lg, project body.md) · codes Badge or meta body.xs text.secondary · spacer · status · ProgressBar sm 240 + value bodyStrong.sm | Gap space.sm; status and progress sit at the end |
| Progress | ProgressBar sm, value rounded to the nearest 10%; value text shows the exact % | Bar tone default; use tone only for enablers |

## Properties

Figma property → code prop (from the component registry):  
• level → level  
• isExpanded → isExpanded + onExpandedChange  
• title → title  
• hasCodes → codes  
• hasMeta + meta → meta  
• hasDescription + description → description  
• hasStatus → status  
• value → progress (0–100)  
• children slot → children

## Do / Don't

Use it for read-only progress roll-ups (Strategy Performance). Expand all / Collapse all sits in the FilterBar above the tree; Enablers Performance follows the goals in the same card.

Don’t use it to edit structure (use StructureTree) or for flat lists (use DataPanel).

Keep titles to one line; codes show pillar links (P1 · P2). Added 1 Dec 2026.
