---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"826:371","name":"LibraryCard · docs","page":"LibraryCard","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=826-371"}
covers: [{"set":"LibraryCard","id":"818:6363"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:02bf39f58b007fd2"
body-hash: "sha256:7bc519a72ef04966"
lint: []
---
## Overview

LibraryCard: one item in a library grid. A Card with a CardHeader (title and more menu), the status and source Badges, then the body for its kind and CardActions. kind = pillar | model | scoreScale | levelScale.

When to use: library pages where users browse reusable items and open, preview, use or edit one at a time: Pillar Library, Assessment Models, Score Scales, Level Scales (Insights). Always inside a CardGrid.

When not to use: records users compare or act on row by row: DataPanel. Picking items to add inside a modal: LibraryItem in LibraryPicker. One summary number: StatCard.

Rules: the status badge (Draft) comes first and shows only for drafts; the source badge (Built-in or Custom) always shows. Level scales list every level: hide LevelItems 4–5 for a 3-level scale. Cards in one grid row share the same height, with CardActions at the bottom.

Code: each card is an &lt;article&gt; in a list (&lt;ul&gt; grid) with the title as its heading. The more menu is a menu button (aria-haspopup="menu", aria-label="More actions for {title}"). Suggested props for Ahmed and Hani: kind, status (draft | published), source (builtIn | custom), levels[]. Equal row heights come from the grid (align-items: stretch), not from padding.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Structure | A hand-built card body on each library page | One LibraryCard pattern; kind picks the body | One source for the four library pages |
| Draft badge, level count | Separate layouts per item | Hidden by override (Draft badge, LevelItems 4–5) | Figma can’t bind booleans to layers inside a Card slot |
| Equal height | Cards stretch to the row height | Bottom padding added in the template (60 on 3-level cards) | Figma grid rows don’t stretch hug cards; code uses the grid |
| Level and count icons | Stroke 1 | Stroke 1, icon/default | Same as the reference |

## Anatomy

*Example (LibraryCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=826-1105).*

1  card: Card, state follows hover and focus  
2  CardHeader: title and the more IconButton (Edit, Delete)  
3  badges: status (Draft, drafts only) then source (Built-in or Custom)  
4  CardText: description (pillar, model)  
5  body: tags and counts (pillar), CardMeta (model, scoreScale) or LevelItems (levelScale)  
6  footer: Created By and Updated (pillar, model), Updated (levelScale)  
7  CardActions: the main action (Preview, Start Assessment, View)  
The body sits in the Card’s content slot: edit texts in place, hide what the item doesn’t have.

## Properties

| Figma | Code | Values |
|---|---|---|
| kind (variant) | kind | pillar, model, scoreScale, levelScale |
| dir (variant) | follows the page dir | ltr, rtl |
| Draft badge (hide by override) | status | draft shows it; published hides it |
| LevelItems 4–5 (hide by override) | levels[] | one LevelItem per level (levelScale) |
| texts (override) | title, description, source, tags, updatedAt | edit in place |

## Do / Don't

### Do

*Example (LibraryCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=826-1572).*

Show only the levels the scale has: hide LevelItems 4–5 for a 3-level scale, and keep the badge count in step (3 Levels).

### Don't

*Example (LibraryCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=826-1640).*

Don’t leave extra LevelItems showing: the badge says 3 Levels but the card lists 5.
