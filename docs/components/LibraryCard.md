---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"826:371","name":"LibraryCard · docs","page":"LibraryCard","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=826-371"}
covers: [{"set":"LibraryCard","id":"818:6363"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:4537bfc83b4ba61d"
body-hash: "sha256:294d785f3b50ecdb"
lint: []
---
## Overview

LibraryCard: one item in a library grid. A Card with a CardHeader (title and more menu), the status and source Badges, then the body for its kind and CardActions. kind = pillar | model | scoreScale | levelScale | template. template is the card in the Templates picker (Assessment Models): image area, title, description, counts and a "Use" button.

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
| Separators | Lines inside the card: pillar solid #F0F0F0; model, scales and template dashed 3/2 #E5E7EB; off-grid paddings (18, 14, 10, 6) | 1px section borders in border.divider (gray/100 #E6E6E6), solid or dashed as the reference; paddings to space tokens: 18→16 and 14→12 rounded, 10 and 6 exact (space.xsPlus, space.2xsPlus) | New token border.divider (17 Dec); spacing within 2px of the reference; card heights differ because of the 14px text minimum and 40px (lg) buttons |
| Template card | Templates picker cards built ad hoc (image, title, description, counts, Use) | kind=template, ltr + rtl | New kind (17 Dec); Use = Button secondary sm; 14px text minimum |

## Anatomy

*Example (LibraryCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=826-1105).*

1  card: Card, state follows hover and focus  
2  CardHeader: title and the more IconButton (Edit, Delete)  
3  badges: status (Draft, drafts only) then source (Built-in or Custom); not in template  
4  CardText: description (pillar, model, template)  
5  body: tags and counts (pillar), CardMeta (model, scoreScale) or LevelItems (levelScale)  
6  footer: Created By and Updated (pillar, model), Updated (levelScale)  
7  CardActions: the main action (Preview, Start Assessment, View)  
8  separators: 1px section borders in border.divider — pillar solid below the description + tags; model dashed (3/2) above Created By and above the action; scoreScale, levelScale and template dashed above the action / footer  
9  image (template only): preview area, bg/neutralSubtle, 169 high; footer = CardMeta + Button secondary sm "Use" (padding 16, dashed top border)  
The body sits in the Card’s content slot: edit texts in place, hide what the item doesn’t have.

## Properties

| Figma | Code | Values |
|---|---|---|
| kind (variant) | kind | pillar, model, scoreScale, levelScale, template |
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
