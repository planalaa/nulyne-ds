---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"236:77","name":"Sortable list · docs","page":"Sortable list","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=236-77"}
covers: [{"set":"SortableItem","id":"235:228","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:3b850cd4d5ce8a27"
body-hash: "sha256:aab1c44c099a275a"
lint: []
---
## Overview

SortableItem

A list item users can reorder by dragging. From the Insights New Pillar screen (951-14078): the "Pillars Dimensions" list (variant nav) and the "Dimensions Questions" list (variant row).

variant=nav: selectable item, one selected at a time; selected = bg.unread + 4px border.selected (borderWidth/accent) on the start edge + title.xs. variant=row: a bordered card with title, badges and edit / delete, the drag handle outside the card. States: default · hover · selected (nav) · dragging (elevation/2).

Rules: show the drag handle only when the order matters and can change · nav lists sit next to the editor of the selected item · row actions: edit (icon.subtle) then delete (icon.error); delete asks for a ConfirmDialog · keep items the same height in one list · RTL: handle on the right, actions on the left. variant=item (19 Nov, from Insights builder lists): grey box (bg.surfaceSunken, radius.md, padding space.lg / space.sm), TreeNodeIcon (exposed nodeIcon), title bodyStrong.md text.secondary, optional drag handle and delete (hasDragHandle, hasDeleteAction); used for dimension and sub-dimension lists. Read-only lists turn both off.

Code: drag with a pointer, and always a keyboard alternative: focus the handle (button, aria-label "Reorder Strategy & Governance"), Space to pick up, arrow keys to move, Space to drop; announce the new position with aria-live.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Nav item background | #F8F8F8 · selected #F2FDFF + 3px #0081A1 | bg.surfaceSunken · selected bg.unread + border.selected | Tokens (bg.unread and border.selected are exact). |
| Nav title | 14 Medium #666 · selected 14 SemiBold #5D6072 | bodyStrong.md text.secondary · selected title.xs text.primary | Tokens; selected title in the primary text colour. |
| Description | 12 #A6A6A6 | body.xs text.secondary | #A6A6A6 fails AA. |
| Drag handle | image 10 × 16 / menu icon | icon grip-vertical 16, icon.subtle | A real icon from our set. |
| Row card | border #D9D9D9, radius 8, padding 12, title 12 #333 | border.default, radius.md, padding space.sm, body.sm text.primary | Tokens; 13 is easier to read than 12. |
| Row actions | pencil grey · trash red, plain icons | IconButton ghost sm (icon.subtle · icon.error) | Real buttons for keyboard and screen readers. |
| States | default, selected | + hover · dragging | Needed for drag and drop. |

## Anatomy

```jsx
<SortableItem hasDeleteAction hasEditAction hasBadges question="Are policies regularly reviewed?" hasDragHandle hasDescription title="Strategy & Governance" description="Evaluates effectiveness of top-level management" variant="nav">Strategy & Governance</SortableItem>
<SortableItem hasDeleteAction question="Are policies regularly reviewed?" hasEditAction hasBadges hasDescription={false} hasDragHandle title="Operational Excellence" variant="nav">Operational Excellence</SortableItem>
<SortableItem hasDeleteAction question="Are policies regularly reviewed?" hasEditAction hasBadges hasDescription={false} hasDragHandle title="Financial Health" variant="nav">Financial Health</SortableItem>
<SortableItem hasDeleteAction question="Are policies regularly reviewed?" hasEditAction hasBadges hasDescription={false} hasDragHandle title="New Dimension" variant="nav">New Dimension</SortableItem>
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
```

Nav  
1  Drag handle grip-vertical 16 icon.subtle  
2  Title bodyStrong.md (selected title.xs) · description body.xs  
3  Selected: bg.unread + 4px border.selected (borderWidth/accent), radius.md  
  
Row  
4  Handle outside the card  
5  Card: border.default, radius.md, padding space.sm  
6  Title body.sm · badges · edit / delete IconButton ghost sm

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| variant | variant | nav · row |
| state | selected · — (hover, dragging from the browser) | default · hover · selected (nav) · dragging |
| title / titleAr · description / descriptionAr · hasDescription | title · description | string · boolean |
| hasBadges · hasEditAction / hasDeleteAction (row) | badges · onEdit / onDelete | boolean |
| hasDragHandle | sortable | boolean |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
```

Show the handle when the order can change, and keep edit before delete in the same place on every row.

### Don't

```jsx
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle={false} hasDeleteAction question="Are policies regularly reviewed?" hasDescription hasEditAction hasBadges={false} variant="row">Are policies regularly reviewed?</SortableItem>
<SortableItem description="Evaluates effectiveness of top-level management" title="Are policies regularly reviewed?" hasDragHandle hasDeleteAction={false} question="Are policies regularly reviewed?" hasDescription hasEditAction={false} hasBadges variant="row">Are policies regularly reviewed?</SortableItem>
```

Don't mix rows with and without handles or actions in one list. Users can't tell which items can move or be edited.
