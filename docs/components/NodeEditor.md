---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"477:337","name":"NodeEditor · docs","page":"NodeEditor","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=477-337"}
covers: [{"set":"NodeEditor","id":"476:481"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:bd13886e6ee88d0d"
body-hash: "sha256:b3703a05f3d2c649"
lint: []
---
## Overview

NodeEditor: the end pane of a builder. Edits the item selected in the StructureTree (pillar, dimension, sub-dimension or question) and lists its children.

When to use: SplitLayout listDetail end slot in the Pillar builder and the Assessment Builder.

When not to use: a stand-alone form page (FormPage) or a quick add (ModalForm).

Rules: title names the item and mode (“Edit Dimension” in the Pillar builder; “Pillar Details”, “Dimension Details”, “Question Details” in the Assessment Builder). See “Content by builder and item type”. The fields slot holds the item’s fields: Name*, Description* (counter), Type, Weight % (TextInput iconInside + percent); for an inline question (Assessment Builder) use the Question Details fields; QuestionFields is for the modal only. hasChildren shows the child list: title (“Dimensions List”), addChildAction (secondary sm + plus, hasAddChildAction) and SortableItem rows, or the emptyText line (content=empty). Questions have no children: hasChildren off. Two stacked cards as in Insights: headerCard (title, description, deleteAction) and bodyCard (fields + children); each bg.surface + border.subtle, padding space.lg, outer corners radius.md, no shadow. Fields stack with gap space.sm: Name, Description, Type (full width), Weight % (299).

Code: &lt;NodeEditor title description fields={…} children={{ title, items, onAdd }} /&gt;. The pane is a &lt;section aria-labelledby&gt; on the title; changes save with the FormFooter actions.

## Changes from the reference

| Insights | V1.0 | Why |
|---|---|---|
| Heading 18 + description in #A6A6A6 | title.md text.primary + body.sm text.secondary | Tokens, readable contrast |
| Counter “112/300 characters” in #C0BFCC | Textarea hasCounter (text.secondary) | Component counter |
| Weight % with a % box | TextInput iconInside + percent (decided 19 Nov) | Box looked clickable |
| Plain-text empty child list (“No Questions yet.”) | Plain text line, as in Insights | Same look, component states |

## Anatomy

1  headerCard: title title.md + description body.sm text.secondary (hasDescription) · deleteAction (hasDeleteAction): IconButton ghost md, trash-2 in icon.subtle, on the end  
2  bodyCard › fields slot: TextInput Name · Textarea Description (counter) · Select Type (full width) · TextInput Weight % (299), gap space.sm  
3  bodyCard › children (hasChildren): childrenTitle title.sm + addChildAction · childItems slot (SortableItem item for dimensions / sub-dimensions, row for questions; gap space.sm) or emptyText (bodyStrong.md text.secondary, centred, as in Insights)  
Cards: padding space.lg, 1px border.subtle, radius.md outer corners, no shadow

## Properties

| Property | Values | Default | Notes |
|---|---|---|---|
| content | filled \| empty | filled | empty = “No Dimension yet.” line (emptyText) |
| dir | ltr \| rtl | ltr |  |
| title / description (+Ar) | text | Pillar Details |  |
| hasDescription | boolean | true |  |
| hasDeleteAction · deleteAction | boolean · exposed IconButton | true | Deletes the selected item (confirm with ConfirmDialog destructive) |
| fields | slot | Name, Description, Type, Weight % | QuestionFields for a question |
| hasChildren | boolean | true | Off for questions |
| childrenTitle (+Ar) | text | Dimensions List |  |
| addChildAction | exposed Button | Add Dimension | Label names the child type |
| childItems | slot | 2 SortableItem rows | content=filled only |

## Do / Don't

### Do

Name the pane after the selected item type and keep the tree selection in sync.

### Don't

Show two items’ fields at once; one selected item, one editor.

## Content by builder and item type

Fill the fields slot and the child list per item type, as in Insights (audited 19 Nov). Pillar builder items are edited here; its questions open the Add / Edit Question modal (QuestionFields). In the Assessment Builder, questions are edited inline (Question Details).

| Builder · item | title | fields slot | child list (row style) | notes |
|---|---|---|---|---|
| Pillar builder · Dimension (default) | Edit Dimension | Dimension Name*, Description* | Sub-Dimensions List (item, subDimension icon) or Questions (row + badges) when the type has no sub-dimensions | No weight in the Pillar builder |
| Pillar builder · Sub-Dimension | Edit Sub-Dimension | Sub-Dimension Name*, Description* | Questions (row + answer-type badge, edit + delete) | Questions → modal |
| Assessment Builder · Pillar (created) | Pillar Details | Pillar Name, Description, Pillar Type*, Weight %* | Dimensions List (item, dimension icon, drag + delete) |  |
| Assessment Builder · Pillar (from library) | pillar name | Weight %* only | Dimensions List (item, no drag / delete) | hasDeleteAction off, hasAddChildAction off; read-only |
| Assessment Builder · Dimension | Dimension Details | Name, Description, Weight % | Sub-Dimensions List (item) |  |
| Assessment Builder · Sub-Dimension | Sub-Dimension Details | Name, Description | Questions List (row + badge, delete only: hasEditAction off) | No weight |
| Assessment Builder · Question | Question Details | Question, Description, Answer Type, Required question (Checkbox), Weight % | none (hasChildren off) | Inline, not QuestionFields |

A2 · Edit Dimension — NodeEditor

Name*, Description*; child list = Sub-Dimensions (or Questions when the type has no sub-dimensions).

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-191).*

A3 · Edit Sub-Dimension — NodeEditor

Name*, Description*; child list = Questions with answer-type badges. Questions open the Add / Edit Question modal (QuestionFields).

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-244).*

B2 · Pillar Details — NodeEditor (created pillar)

Pillar Name, Description, Pillar Type*, Weight %*; child list = Dimensions.

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-389).*

B3 · Library pillar — NodeEditor, read-only

Added from the Pillar Library (as Insights): title + description as text, only Weight % editable, no delete; Dimensions List rows are grey boxes with the type icon and title only (no add, drag or delete).

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-487).*

B4 · Dimension Details — NodeEditor

Name, Description, Weight %; child list = Sub-Dimensions.

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-533).*

B5 · Sub-Dimension Details — NodeEditor

Name, Description (no weight); child list = Questions.

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-612).*

B5b · Sub-Dimension Details — with questions

Questions List as Insights (Assessment Builder): drag handle outside, bordered row, question + answer-type badge, delete only (hasEditAction off).

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-656).*

B6 · Question Details — NodeEditor, inline

Question, Description, Answer Type, Required question, Weight %; no child list. Different from the modal (QuestionFields).

*Example (NodeEditor): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=516-764).*
