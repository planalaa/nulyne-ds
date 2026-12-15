---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"989:1158","name":"GroupedList · docs","page":"GroupedList","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=989-1158"}
covers: [{"set":"GroupedList","id":"978:267"},{"set":"QuestionItem","id":"978:123","section":"QuestionItem · covered here"},{"set":"GroupedListGroup","id":"943:41","section":"GroupedListGroup · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:692875cc7518a6a9"
body-hash: "sha256:0baa84d050d7e3f5"
lint: []
---
## Overview

GroupedList: collapsible groups of items, each with a title and a count. Built from GroupedListGroup (header + items slot) and QuestionItem; groups are separated by Dividers. Put it inside a Panel.

When to use: items that belong to named groups users scan or open one at a time: workshop questions by phase (Strategy 125:1381 / 435:6784), checklists by category.

When not to use: flat lists (DataPanel), rows users build inside a form (TableField), navigation (Tabs, Sidebar), facts that must all be visible at once (DetailSection).

Rules: the group title says what its items share; the count is the number of items in that group. First group expanded by default, the rest collapsed; several groups can be open at once. Don’t show an empty expanded group: hide it or keep it collapsed with count 0. Items come from the items slot; QuestionItem is the first item type.

Code: &lt;GroupedList&gt; with &lt;GroupedList.Group title count defaultExpanded&gt; children. The header is a &lt;button aria-expanded aria-controls&gt; holding the title and count; the items region has role="region" aria-labelledby the header. Chevron rotation respects prefers-reduced-motion.

## Changes from the reference

| Area | Strategy reference | NuLyne v1 | Why |
|---|---|---|---|
| Header | Phase title with question count and chevron (125:1381 / 435:6784) | Title bodyStrong.md + count Badge (subtle, info) + chevron icon.subtle; the whole header is the toggle | Same count Badge as TableField and Panel; one click target |
| Items | Question cards with number and an optional “System generated” tag | QuestionItem: number title.xs text.infoSubtle, optional Badge, question body.md; border.subtle, radius.md | One reusable item component instead of ad-hoc cards |
| Separation | Groups stacked in one card | Divider between groups inside the GroupedList slot | Easier to scan long lists |
| RTL | Not in the reference | dir=rtl on GroupedList, GroupedListGroup and QuestionItem; order and chevron mirrored, Q-numbers stay Latin | Arabic ready |
| Expand state | — | state expanded \| collapsed on GroupedListGroup; first group expanded by default | Maps to the expanded prop in code |

## Anatomy

*Example (GroupedList): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=989-1226).*

1  GroupedList: vertical stack of GroupedListGroup (slot groups), Divider between groups   2  group header: title bodyStrong.md text.primary + count Badge subtle info + chevron icon.subtle, padding-block space.md   3  items slot: gap space.sm, shown when expanded   4  QuestionItem: number title.xs text.infoSubtle, optional Badge, question body.md; border.subtle, radius.md, padding space.sm / space.md

## Properties

| Figma | Code | Values |
|---|---|---|
| GroupedList · dir (variant) | dir (from locale) | ltr · rtl |
| GroupedList · groups (slot) | children | GroupedListGroup instances |
| GroupedListGroup · state (variant) | expanded / defaultExpanded (boolean) | expanded · collapsed |
| GroupedListGroup · title / titleAr | title | text |
| GroupedListGroup · hasCount, items (slot) | count, children | count Badge; QuestionItem instances |
| QuestionItem · number / text / textAr | number, text | “Q1”, question text |
| QuestionItem · hasBadge, badge (exposed), hasEditAction, hasDeleteAction | badge, onEdit, onDelete | Badge subtle neutral “System generated” · subtle accent “Custom”; edit (pencil, icon.subtle) and delete (trash, icon.error) for custom questions only |

## Do / Don't

### Do

*Example (GroupedList): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=989-1292).*

Expand the first group and show a count on every group, so users see the size of each group before opening it.

### Don't

*Example (GroupedListGroup): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=989-1296).*

Don’t nest a group inside a group: the second level is hard to scan and the counts stop adding up. Use separate groups at one level, or a tree (TreeItem) when the data really has levels. Don’t put form inputs in a GroupedList.

## QuestionItem

QuestionItem: covered by this container (it has no docs container of its own). One question in a GroupedList group (workshop questions). Number (title.xs text.infoSubtle), optional Badge (“System generated”), question text body.md. Bordered box: border.subtle, radius.md, padding space.sm / space.md. 26…  
Code: &lt;QuestionItem number text badge onEdit onDelete /&gt;

## GroupedListGroup

GroupedListGroup: covered by this container (it has no docs container of its own). One collapsible group in a GroupedList: header (title bodyStrong.md + count Badge subtle info + chevron icon.subtle, padding-block space.md) and an items slot (gap space.sm) shown when expanded.  
Code: &lt;GroupedListGroup title count isExpanded onExpandedChange /&gt;
