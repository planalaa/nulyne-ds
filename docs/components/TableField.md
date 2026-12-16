---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"890:87","name":"TableField · docs","page":"TableField","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=890-87"}
covers: [{"set":"TableField","id":"888:44"}]
status: "stable"
exported: "2026-12-16"
source-hash: "sha256:c2f710d1cd051062"
body-hash: "sha256:72631baa09cc28df"
lint: []
---
## Overview

TableField: a table inside a form. Title + count on the start, “Add …” action on the end, a bordered table below. Rows can be removed; some cells can be edited (TableCell number / select).

When to use: lists that users build inside a form: aligned goals and contributing programs (workshop configuration), KPIs on element forms, KPI parameters (Create KPI), team members.

When not to use: read-only facts (DetailSection), long lists users search, filter or page through (DataPanel), a single repeated value (TagInput).

Rules: the title says what the rows are; the count shows how many. “Add …” opens a picker or a dialog (LibraryPicker, ModalForm); it never adds an empty row. Remove = TableCell actions with only the delete button. Empty: one centred line inside the table, header kept, Add still visible. One Add action per table.

Code: &lt;section aria-labelledby&gt; with the title as its label; a real &lt;table&gt;; delete buttons aria-label “Remove {row name}”; editable cells have their own label (“Contribution weight for {row}”); announce added / removed rows with aria-live="polite".

## Changes from the reference

| Area | Strategy reference | NuLyne v1 | Why |
|---|---|---|---|
| Header | Grey header bar + title + “Add Goal” (workshop 435:23024); title + “Add Parameter” outline (Create KPI 703:27194); “+ Add KPI” link under the table (Add Project 172:10353) | Title + count Badge on the start, Button outline md + plus on the end, table below | Alaa, 25 Nov: option B; same as the builders’ Structure heading |
| Weight cell | Plain input + “%” | TableCell type=input: TextInput sm + suffix | Existing NumberInput (keeps steppers); new TableCell type approved 25 Nov |
| Remove | Grey square icon button | TableCell actions, delete only (IconButton dangerSubtle) | Existing cell |
| Table | 1px border, radius 4–8, grey header | TableHeaderCell + TableCell, border.default, radius.md | Same table as DataPanel |
| Empty | Not designed | One centred line, body.md text.secondary | New |

## Anatomy

*Example (TableField): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=890-389).*

1  header: title bodyStrong.md text.primary + count (Badge subtle info, exposed, hasCount), gap space.xs  
2  addAction: Button outline md + plus (exposed, hasAddAction) on the end  
3  table (slot): border.default, radius.md, bg.surface; TableHeaderCell row + TableCell rows  
4  header → table gap space.sm

## Properties

| Figma | Code | Values |
|---|---|---|
| state (variant) | — (rows.length === 0) | filled · empty |
| title / titleAr | title | string |
| hasCount + count (Badge, exposed) | count | number |
| hasAddAction + addAction (Button, exposed) | addLabel, onAdd | “Add Program”, “Add Goal”… |
| table (slot) | columns, rows, onRemove | TableHeaderCell + TableCell (text · number · select · actions) |
| TableCell type=input (new) | &lt;NumberInput size="sm"&gt; + suffix | value, suffix / suffixAr, hasSuffix |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

*Example (TableField): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=890-533).*

Open a picker or a dialog from “Add …”, list what was added, and let users edit only the values that belong to the row (here the weight).

### Don't

*Example (TableField): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=890-690).*

Don’t hide the Add action when the table is empty; the empty line points to it. Don’t add empty editable rows on “Add”.
