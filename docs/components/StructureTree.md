---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"470:2","name":"StructureTree · docs","page":"StructureTree","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=470-2"}
covers: [{"set":"StructureTree","id":"469:337"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:55492f49cdf4801e"
body-hash: "sha256:8d9c252327c24e37"
lint: []
---
## Overview

StructureTree: the start pane of a builder. Shows the item hierarchy (pillars → dimensions → sub-dimensions → questions) as TreeItems; selecting one opens it in the NodeEditor.

When to use: SplitLayout listDetail start slot in the Pillar builder and the Assessment Builder.

When not to use: flat reorderable lists (SortableItem), page navigation (Sidebar, Tabs).

Rules: header title + count Badge (hasCount). hasActions shows “Add From Pillar Library” and “Create New Pillar” (Assessment Builder only). The items slot holds TreeItems with variant=builder (gap space.xs), levels set by the pillar structure type (1–3, plus questions). content=empty shows EmptyState instead. addAction (secondary, full width, circle-plus) adds an item at the current level; its label names the level (“Add New Dimension”). Styled like Panel compact: bg.surface, 1px border.subtle, radius.md, padding / gap space.md, no shadow.

Code: &lt;StructureTree title count actions onAdd&gt;{&lt;Tree&gt;…&lt;/Tree&gt;}&lt;/StructureTree&gt;. The list is role="tree" with aria-label = title; count is announced with the title (“Pillars List, 4 items”).

## Changes from the reference

| Insights | V1.0 | Why |
|---|---|---|
| Pane 437 wide, radius 8, inside a 12-radius page | Fills SplitLayout start (448 at 1392), radius.md | Grid + one radius |
| Count shown as plain “4 Items” text | Badge subtle info | Reusable, readable |
| “Add New Dimension” as teal text | Button secondary full width with circle-plus | A real button: focus, hover, keyboard |

## Anatomy

1  header: title bodyStrong.lg text.primary + count Badge (hasCount), space between; border.subtle divider below, padding-bottom space.sm  
2  actions (hasActions): libraryAction + createAction, Button secondary sm, gap space.sm  
3  items slot: TreeItems, gap space.3xs  ·  or emptyState (content=empty)  
4  addAction (hasAddAction): Button secondary md, full width, circle-plus, centred

## Properties

| Property | Values | Default | Notes |
|---|---|---|---|
| content | filled \| empty | filled | empty swaps the list for EmptyState |
| dir | ltr \| rtl | ltr |  |
| title (+Ar) | text | Pillars List |  |
| hasCount · count | boolean · exposed Badge | true | Badge label = “N Items” |
| hasActions · libraryAction, createAction | boolean · exposed Buttons | false | Assessment Builder |
| items | slot | 4 TreeItems | Only in content=filled |
| hasAddAction · addAction | boolean · exposed Button | true | Label names the level |
| emptyState | exposed EmptyState |  | Only in content=empty |

## Do / Don't

### Do

Keep one item selected and show it in the NodeEditor next to the tree.

### Don't

Put editing fields inside the tree; the tree only selects and orders.
