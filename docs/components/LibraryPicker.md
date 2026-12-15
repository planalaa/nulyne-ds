---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"582:470","name":"LibraryPicker · docs","page":"LibraryPicker","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=582-470"}
covers: [{"set":"LibraryPicker","id":"581:820"},{"set":"LibraryItem","id":"580:282","section":"LibraryItem · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:665188fe82e802fd"
body-hash: "sha256:967b1edafccf084f"
lint: []
---
## Overview

LibraryPicker · LibraryItem

LibraryPicker: a modal for adding existing items from a library into a builder. LibraryItem: one selectable item in that list.  
LibraryItem · 30 Nov: layout = default | compact. compact = checkbox + title (body.md) + optional description (body.xs, hasDescription), padding space.sm / space.md, no tags, meta or preview.  
LibraryPicker · 30 Nov: state=checklist — simple checkbox picker (Add Departments 337:7466, Pick Team Members 337:30484, Add Owner 1999:25112): description line, search, result line, LibraryItem compact rows, footer Cancel · “Add n …” (disabled at 0).

When to use: “Add From Pillar Library” in the builders (Structure → library action). Reuse it for any library whose items share this anatomy (title, tags, description, creator, preview).

When not to use: picking one option inside a form (use ChoiceCard or Radio). Creating a new item (use ModalForm).

Rules: selection is shown by the checkbox only, no tint (as Insights). “Add Selected (n)” shows the count and is disabled at 0. Search filters by title and tags; when nothing matches, show “No pillars found”. The list scrolls inside the modal body; header, search and footer stay fixed. The preview (eye) opens the item read-only and never toggles selection.

Code: &lt;LibraryPicker title items selectedIds onSearch onPreview onAdd onCancel /&gt; · &lt;LibraryItem title description tags createdBy selected onToggle onPreview /&gt;

## Changes from the reference

| Insights | NuLyne | Why |
|---|---|---|
| Modal width 878 | Modal md (784) | Uses an existing modal size; closest to Insights |
| Card border #F0F0F0 | border/subtle (same value) | Tokenised, same look |
| Search field styled separately | Standard TextInput iconInside lg, no label | One input style across the product |
| Hover / focus not defined | hover: bg/hover · focus: border/focus + focus/ring | Mouse and keyboard feedback |
| Empty search result not shown in the reference | “No pillars found” line | Clear feedback when the search finds nothing |
| Avatar + name + role · department + email (Pick Team Members, Add Owner) | LibraryItem compact + hasAvatar + meta line; compact title Medium 13, description 11 | Matches the reference rows. One avatar colour token; the reference uses a colour per person. |

## Anatomy

LibraryItem  
1  checkbox: Checkbox, no label; checked = selected  
2  title: bodyStrong.md text.primary  
3  tags (slot): Badge subtle info, gap space.xs  
4  description: body.sm text.secondary  
5  meta: “Created By:” body.sm text.secondary + creatorLink (Link)  
6  previewAction: IconButton ghost md, eye icon  
Container: bg.surface, 1px border.subtle, radius.sm, padding space.md, gap space.sm; content gap space.2xs  
  
LibraryPicker  
1  modal: Modal md (title, close)  
2  search: TextInput iconInside lg, no label  
3  list: LibraryItems, gap space.sm, scrolls  
4  footer: Cancel (ghost) + “Add Selected (n)” (primary, disabled at 0)

## Properties

| Property | Type | Values / default | Notes |
|---|---|---|---|
| LibraryItem · state | variant | default · hover · selected · focus | selected = checkbox checked, no tint |
| LibraryItem · dir | variant | ltr · rtl | RTL mirrors the order |
| title / titleAr | text | Security | bodyStrong.md |
| description / descriptionAr | text | Information security and data protection | body.sm |
| metaLabel / metaLabelAr | text | Created By: | creator name is the creatorLink label |
| hasBadges · tags | boolean · slot | true · 2 Badges | tags slot takes Badge subtle info |
| hasMeta | boolean | true | “Created By:” line |
| hasPreviewAction | boolean | true | eye IconButton |
| creatorLink | nested (exposed) | Link | set label / labelAr |
| LibraryPicker · state | variant | results · noResults | noResults: “No pillars found”, Add disabled |
| LibraryPicker · dir | variant | ltr · rtl |  |
| modal | nested (exposed) | Modal md | title, footer button labels and state |
| state=grouped (variant) | groups, filters | filter row (search + ≤2 Selects) · “Showing n of n · n selected” · group heading = EntityTag + name + count; LibraryItem with code Badge + meta line | title, footer button labels and state |
| LibraryItem · hasAvatar + hasMeta (layout=compact) | boolean + Avatar (exposed) · boolean + metaLabel | false · false — both on = person row: checkbox · avatar · name · role · department · email | Pick Team Members, Add Owner. Name bodyStrong/sm; role · department body/2xs text.secondary; email body/2xs text.subtle. Compact title is Medium 13 for every compact row. |

## Do / Don't

### Do

Show the selected count in the primary action and keep it disabled until at least one item is selected.

### Don't

Tint the selected card or make the whole card look like a button; only the checkbox shows selection, as in Insights.

## LibraryItem

LibraryItem: covered by this container (it has no docs container of its own). LibraryItem: one selectable item in a library picker (e.g. Add From Pillar Library). Checkbox + title + tags + description + "Created By" link + preview action. Selected = checkbox checked only (no tint), as in Insights.  
Code: &lt;LibraryItem layout isSelected onSelectedChange title tags description meta previewLabel /&gt;
