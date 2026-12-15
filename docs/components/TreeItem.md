---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"467:2","name":"TreeItem · docs","page":"Tree","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=467-2"}
covers: [{"set":"TreeItem","id":"466:771"},{"set":"TreeNodeIcon","id":"472:243","section":"TreeNodeIcon · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:753d14d50985e030"
body-hash: "sha256:3e86f5f1f7437adb"
lint: []
---
## Overview

TreeItem: one row in a hierarchy (pillar → dimension → sub-dimension → question). Shows its depth by indent, a chevron when it has children, an optional type icon and description.

When to use: the structure pane of the Pillar builder and the Assessment Builder (StructureTree), and any nested list users expand and select.

When not to use: a flat list users reorder → SortableItem. Main navigation → Sidebar items. Rows with columns → Table.

Rules: variant=outline (structure / read views: chevron on the start, plain rows, count Badges) or variant=builder (builder tree: chevron on the end, down when collapsed and up when expanded; level-1 rows are boxed in bg.surfaceSunken; drag handle on level 1; indents 0 / 32 / 48 / 64 so children sit past the parent’s icon). Selected in both: bg.unread + a 2px border.info bar on the start edge. Level 1–4, indent = level steps of 16 (space.md / xl / 2xl). hasChildren shows the chevron; the toggle space stays so titles line up. The type icon is a TreeNodeIcon (pillar, dimension, subDimension, question); its colour comes from tokens. Parents can show a count Badge (hasCount). One item selected at a time. Width fills the tree.

Code: &lt;TreeItem level={2} expanded={…} selected={…} icon={…} title description /&gt;. Inside role="tree": role="treeitem", aria-level, aria-expanded (when it has children), aria-selected. Keys: ↑/↓ move, → expand / go to first child, ← collapse / go to parent (mirrored in RTL), Enter selects.

## Changes from the reference

| Insights | V1.0 | Why |
|---|---|---|
| Indent about 16–17 per level, set by hand | level 1–4 with indent tokens (0 / 16 / 32 / 48) | Same steps everywhere |
| Selected: teal start bar on parents, purple tint on children | bg.unread + border.info start bar for every level | Tokens; adapts to Dark |
| Level-1 rows tinted #F8F8F8 in some screens | No tint by level; hover uses bg.hover | One look per state, not per level |
| No keyboard or tree semantics | role tree / treeitem, arrow keys | Accessibility |

## Anatomy

1  dragHandle (hasDragHandle): grip-vertical 16, icon.subtle  
2  indent: width from level (space.none / md / xl / 2xl)  
3  toggle: 16 box with chevron (hasChildren); right when collapsed, down when expanded; left in RTL  
4  nodeIcon (hasLeadingIcon, exposed TreeNodeIcon): type pillar · dimension · subDimension · question, 16, colours icon.info · treeNodeIcon.dimension (purple #9333EA, as Insights) · icon.warning · icon.success  
5  text: title body.md text.primary, description body.xs text.secondary (hasDescription)  
6  count (hasCount, exposed Badge subtle info): “14 Items” / “2 Questions”, on the end side  
7  row: padding space.xs / space.sm, gap space.xs, radius.md; hover bg.hover; selected bg.unread + 2px border.info on the start edge; focus focus/ring · builder: toggle moves to the end, level-1 rows bg.surfaceSunken, padding space.sm

## Properties

| Property | Values | Default | Notes |
|---|---|---|---|
| variant | outline \| builder | outline | builder = Pillar builder / Assessment Builder tree |
| level | 1 \| 2 \| 3 \| 4 | 1 | Depth in the tree |
| isExpanded | false \| true | false | Chevron direction; only matters with hasChildren |
| state | default \| hover \| selected \| focus | default |  |
| dir | ltr \| rtl | ltr |  |
| title / description (+Ar) | text |  |  |
| hasDescription | boolean | true | Usually on for level 1, off below |
| hasChildren | boolean | true | Off for leaves (questions) |
| hasLeadingIcon · nodeIcon | boolean / icon swap | false / list |  |
| hasCount · count | boolean · exposed Badge | false | Item count on parents (“14 Items”, “2 Questions”) |
| hasDragHandle | boolean | false | When the order can be changed |

## Do / Don't

### Do

Keep the toggle space on leaves so titles at the same level line up.

### Don't

Indent with spaces or padding by hand; use level.

## TreeNodeIcon

TreeNodeIcon: covered by this container (it has no docs container of its own). Icon for a tree node type: pillar, dimension, subDimension, question.  
Code: &lt;TreeNodeIcon type /&gt;
