---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"172:127","name":"Table · docs","page":"Table","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=172-127"}
covers: [{"set":"TableHeaderCell","id":"170:247","section":"TableHeaderCell · covered here"},{"set":"TableCell","id":"171:265","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:a58f6342d60d73e5"
body-hash: "sha256:a1a5f8d3c1251b78"
lint: []
---
## Overview

Table · TableHeaderCell · TableCell

Shows records users compare, sort and act on: users, groups, assessments, models. Rebuilt from the old kit Table cells used across Insights (groups, users, deployed models).

TableHeaderCell: 48 high (table.headerHeight), bg.surfaceSunken, label title.xs (14 SemiBold), optional sort icon (unsorted · ascending · descending), align start / center / end (center for short columns such as R / A / C / I), checkbox column. TableCell: min 54 high (table.rowMinHeight), padding space.sm / space.md, bottom border.default; type text · avatar · twoLine · badge · actions · menu · progress · checkbox · score; state = the row state default · hover · selected.  
TableCell · 30 Nov: new type=progressDetail (value title.xs text.link → ProgressBar sm without label → caption body.xs text.secondary; props text/textAr, caption/captionAr, hasCaption; width 200) for Strategy “Performance”. Entity variants: hasTitle (boolean, default on); off = tags only, stacked in a vertical tagList. Code: &lt;TableCell type="progressDetail" value caption/&gt;, &lt;TableCell type="entity" showTitle={false}/&gt;.  
TableCell · 30 Nov: type=scoreLevel — score (bodyStrong.md) + level (body.md) on one line, start-aligned (Strategy Values “Achievement Score”: “3.5 Operator”). Props score / scoreAr + level / levelAr. Code: &lt;TableCell type="scoreLevel" score="3.5" level="Operator" /&gt;.

Rules: header labels in Title Case ("Date Added", never "DATE ADDED") · text aligns start, numbers align end so digits line up · dates dd / mm / yyyy ("09 / 02 / 2025") · the actions column is the last column, aligned to the end, fixed width; more than two actions → one menu (⋮) · selected rows only with a checkbox column; the header checkbox selects the page (indeterminate when some are selected) · Pagination sits under the table, aligned to the end · no data → EmptyState plain inside the table frame · RTL: columns mirror, Latin digits.

Code: a real &lt;table&gt; with &lt;th scope="col"&gt;; sortable headers are buttons with aria-sort; the row checkbox has an aria-label with the row name; hover is CSS only.

## Changes from the reference

| Area | Reference (old kit Table · Insights) | NuLyne v1 | Why |
|---|---|---|---|
| Header text | 14 SemiBold #212B37 | font/title/xs (new, 14 SemiBold) text.primary | Matches; new style added to the scale (Alaa, 12 Nov). |
| Header case | Mixed: "NAME", "EMAIL", "Creation Date" | Title Case | Alaa, 12 Nov: one rule for all tables. |
| Sort icon | chevrons-up-down 20, pushed to the cell end | 16, next to the label; ascending / descending icons added | Shows the current sort; stays with its label in wide columns. |
| Avatar sub-text | 11 Regular #808080 | body.xs (12) text.secondary | #808080 fails AA; 11 is below the Arabic minimum. |
| Row states | none | hover bg.hover · selected bg.selected (+ checked checkbox) | Needed for row selection. Alaa, 12 Nov. |
| Actions column | centred | end-aligned, last column, fixed width | Common practice: actions sit where the eye ends a row and never shift with content. |
| Print button | cyan #D0FFFF | IconButton brandSubtle | Not in our palette; one button style per row. |
| Delete button | #FFE6E6 + red icon | IconButton dangerSubtle (new): bg.errorSubtle, icon.error; actions = view · delete · print | Alaa, 12 Nov. Hover bg.errorSubtleHover (new token). |
| Dot cell | empty variant | removed | It had no content. |
| Dates | "Jan 5, 2026" and "09/02/2025" | dd / mm / yyyy | Alaa, 12 Nov. |
| Score cell | "3.8" 14 Medium #15A3C7 over "out of 5" 11 #808080, centred | TableCell type=score: bodyStrong.md text.link · body.2xs text.secondary (title / subtitle props) | Nearest text tokens; #808080 fails AA. |
| captionTone (6 Dec) | Strategy Analysis reference | secondary \| error \| warning: Badge cells only: tone of the caption under the badge (e.g. "Missing since 8 Jun 2026" in text.error). | New in v0.5 (Strategy Analysis). |
| twoLine hasBadge (6 Dec) | Strategy Analysis reference | boolean: Pinned badge next to the title (editions list pinned draft). | New in v0.5 (Strategy Analysis). |
| type=button (6 Dec) | Strategy Analysis reference | exposed Button neutral sm: Row action cells (View, Create draft, Open draft). | New in v0.5 (Strategy Analysis). |
| type=trend (7 Dec) | Strategy Analysis reference | exposed StatusTrend: Status dots per edition in tables (Consolidated related projects). | New in v0.5 (Strategy Analysis). |
| type=labeledText (7 Dec) | Strategy Analysis reference | caption + text: Overline label (caption) above one line of body.md text, truncated with an ellipsis (Explore Table "Text" column). | New in v0.5 (Strategy Analysis). |
| Header height | Strategy Analysis reference | 48: TableHeaderCell is fixed 48 high; do not set it to fill a hug row. | New in v0.5 (Strategy Analysis). |
| type=text wraps (7 Dec) | Project workspace reference | Text fills the cell and wraps (was hug and overflowed long Definition text). | Fix (Alaa, 7 Dec). |

## Anatomy

```jsx
<TableHeaderCell type="checkbox" sort="none" align="start">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="unsorted" align="start">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="end">Total Users</TableHeaderCell>
<TableHeaderCell type="text" sort="descending" align="start">Date Added</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="start">Status</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="end">Actions</TableHeaderCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell tags="[object Object]" hasBadge={false} level="Operator" suffix="%" hasLink={false} hasSuffix icon="20:2617" hasDeleteAction scoreMax="out of 5" subtitle="hana@nulyne.gov" title="Huda Majid" hasTitle hasCaption={false} score="3.8" hasSecondaryBadge={false} type="avatar" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasCaption={false} tags="[object Object]" hasSuffix hasDeleteAction subtitle="mona@example.com" icon="20:2617" hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" hasLink={false} title="Mona Adly" suffix="%" type="text" align="end" captionTone="secondary">8</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">09/02/2025</TableCell>
<TableCell hasBadge={false} hasTitle hasSuffix icon="20:2617" level="Operator" hasDeleteAction subtitle="mona@example.com" title="Mona Adly" tags="[object Object]" hasLink={false} hasSecondaryBadge={false} suffix="%" scoreMax="out of 5" hasCaption={false} score="3.8" type="badge" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasCaption={false} level="Operator" hasSuffix hasLink={false} suffix="%" icon="20:2617" hasTitle hasDeleteAction score="3.8" scoreMax="out of 5" tags="[object Object]" hasSecondaryBadge={false} subtitle="mona@example.com" title="Mona Adly" type="menu" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell score="3.8" hasLink={false} suffix="%" tags="[object Object]" icon="20:2617" hasTitle level="Operator" hasSecondaryBadge={false} scoreMax="out of 5" hasBadge={false} hasDeleteAction subtitle="mona@example.com" hasCaption={false} hasSuffix title="Mona Adly" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell tags="[object Object]" level="Operator" hasTitle hasLink={false} hasBadge={false} hasSuffix icon="20:2617" title="Nadia Samir" suffix="%" hasDeleteAction hasCaption={false} hasSecondaryBadge={false} subtitle="omar@nulyne.gov" scoreMax="out of 5" score="3.8" type="avatar" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} suffix="%" icon="20:2617" hasLink={false} level="Operator" hasSecondaryBadge={false} subtitle="mona@example.com" scoreMax="out of 5" hasDeleteAction hasTitle hasSuffix hasCaption={false} tags="[object Object]" score="3.8" title="Mona Adly" type="text" align="end" captionTone="secondary">5</TableCell>
<TableCell hasBadge={false} hasLink={false} hasTitle tags="[object Object]" hasCaption={false} hasSuffix hasDeleteAction suffix="%" hasSecondaryBadge={false} scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" title="Mona Adly" icon="20:2617" type="text" align="start" captionTone="secondary">25/01/2026</TableCell>
<TableCell hasBadge={false} level="Operator" tags="[object Object]" hasTitle suffix="%" icon="20:2617" subtitle="mona@example.com" scoreMax="out of 5" title="Mona Adly" hasCaption={false} hasDeleteAction hasLink={false} score="3.8" hasSuffix hasSecondaryBadge={false} type="badge" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasLink={false} hasCaption={false} suffix="%" hasDeleteAction hasTitle tags="[object Object]" hasSecondaryBadge={false} subtitle="mona@example.com" title="Mona Adly" scoreMax="out of 5" icon="20:2617" hasSuffix level="Operator" score="3.8" type="menu" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell level="Operator" hasSuffix tags="[object Object]" hasLink={false} hasDeleteAction suffix="%" icon="20:2617" score="3.8" scoreMax="out of 5" hasSecondaryBadge={false} hasTitle subtitle="mona@example.com" hasBadge={false} hasCaption={false} title="Mona Adly" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasTitle hasSuffix icon="20:2617" hasCaption={false} hasSecondaryBadge={false} scoreMax="out of 5" subtitle="lina@nulyne.gov" score="3.8" suffix="%" level="Operator" tags="[object Object]" hasLink={false} hasDeleteAction title="Rami Sabri" type="avatar" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasLink={false} icon="20:2617" hasSuffix suffix="%" hasCaption={false} hasSecondaryBadge={false} level="Operator" score="3.8" hasDeleteAction subtitle="mona@example.com" scoreMax="out of 5" hasBadge={false} tags="[object Object]" title="Mona Adly" type="text" align="end" captionTone="secondary">12</TableCell>
<TableCell hasBadge={false} hasTitle hasSuffix hasCaption={false} tags="[object Object]" suffix="%" icon="20:2617" scoreMax="out of 5" hasSecondaryBadge={false} score="3.8" subtitle="mona@example.com" level="Operator" hasLink={false} hasDeleteAction title="Mona Adly" type="text" align="start" captionTone="secondary">15/10/2025</TableCell>
<TableCell tags="[object Object]" hasSuffix level="Operator" suffix="%" score="3.8" hasDeleteAction subtitle="mona@example.com" hasSecondaryBadge={false} hasLink={false} title="Mona Adly" hasTitle icon="20:2617" scoreMax="out of 5" hasBadge={false} hasCaption={false} type="badge" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasLink={false} tags="[object Object]" suffix="%" icon="20:2617" hasDeleteAction title="Mona Adly" scoreMax="out of 5" hasTitle hasSuffix hasCaption={false} score="3.8" hasSecondaryBadge={false} subtitle="mona@example.com" type="menu" align="start" captionTone="secondary">Human resources</TableCell>
```

1  Table frame: border.default 1px, square corners, inside a card (bg.surface, radius.md, padding space.md) with Pagination  
2  Header: TableHeaderCell, 48, bg.surfaceSunken, title.xs  
3  Sort: unsorted (icon.subtle) · ascending / descending (icon.default)  
4  Checkbox column: 48 wide (table.checkboxColumnWidth), divider on its inner side  
5  Body: TableCell, min 54, padding space.sm / space.md, bottom border.default  
6  Row states: hover bg.hover · selected bg.selected  
7  Numbers align end · actions (menu) last, aligned end

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| TableHeaderCell · type | column.type | text · checkbox |
| TableHeaderCell · sort | aria-sort / sortDirection | none · unsorted · ascending · descending |
| TableHeaderCell · align, TableCell · align | column.align | start · center · end (center: header only; checkbox cells are always centred) |
| TableHeaderCell · label / labelAr | column.header | string |
| TableCell · type / hasSecondaryBadge | column.type / cell renderer | text · avatar · twoLine · badge · actions · menu · progress · checkbox · score · select · input · entity · link · badge type can show a second, neutral badge (hasSecondaryBadge) · select type = Select sm 190 + optional delete IconButton dangerSubtle (hasDeleteAction), e.g. user role · icon (+ icon swap; icon-only, needs aria-label; 23 Nov) · number type (25 Nov) = NumberInput sm (exposed) + optional suffix (suffix / suffixAr, hasSuffix, default “%”), for editable values in a TableField (contribution weight) |
| TableCell · state | row hover (CSS) · row.selected | default · hover · selected |
| TableCell · text / title / subtitle (+Ar) | cell value | string |
| all · dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<TableHeaderCell type="checkbox" sort="none" align="start">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="unsorted" align="start">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="end">Total Users</TableHeaderCell>
<TableHeaderCell type="text" sort="descending" align="start">Date Added</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="start">Status</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="end">Actions</TableHeaderCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell tags="[object Object]" hasBadge={false} level="Operator" suffix="%" hasLink={false} hasSuffix icon="20:2617" hasDeleteAction scoreMax="out of 5" subtitle="hana@nulyne.gov" title="Huda Majid" hasTitle hasCaption={false} score="3.8" hasSecondaryBadge={false} type="avatar" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasCaption={false} tags="[object Object]" hasSuffix hasDeleteAction subtitle="mona@example.com" icon="20:2617" hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" hasLink={false} title="Mona Adly" suffix="%" type="text" align="end" captionTone="secondary">8</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">09/02/2025</TableCell>
<TableCell hasBadge={false} hasTitle hasSuffix icon="20:2617" level="Operator" hasDeleteAction subtitle="mona@example.com" title="Mona Adly" tags="[object Object]" hasLink={false} hasSecondaryBadge={false} suffix="%" scoreMax="out of 5" hasCaption={false} score="3.8" type="badge" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasCaption={false} level="Operator" hasSuffix hasLink={false} suffix="%" icon="20:2617" hasTitle hasDeleteAction score="3.8" scoreMax="out of 5" tags="[object Object]" hasSecondaryBadge={false} subtitle="mona@example.com" title="Mona Adly" type="menu" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell score="3.8" hasLink={false} suffix="%" tags="[object Object]" icon="20:2617" hasTitle level="Operator" hasSecondaryBadge={false} scoreMax="out of 5" hasBadge={false} hasDeleteAction subtitle="mona@example.com" hasCaption={false} hasSuffix title="Mona Adly" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell tags="[object Object]" level="Operator" hasTitle hasLink={false} hasBadge={false} hasSuffix icon="20:2617" title="Nadia Samir" suffix="%" hasDeleteAction hasCaption={false} hasSecondaryBadge={false} subtitle="omar@nulyne.gov" scoreMax="out of 5" score="3.8" type="avatar" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} suffix="%" icon="20:2617" hasLink={false} level="Operator" hasSecondaryBadge={false} subtitle="mona@example.com" scoreMax="out of 5" hasDeleteAction hasTitle hasSuffix hasCaption={false} tags="[object Object]" score="3.8" title="Mona Adly" type="text" align="end" captionTone="secondary">5</TableCell>
<TableCell hasBadge={false} hasLink={false} hasTitle tags="[object Object]" hasCaption={false} hasSuffix hasDeleteAction suffix="%" hasSecondaryBadge={false} scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" title="Mona Adly" icon="20:2617" type="text" align="start" captionTone="secondary">25/01/2026</TableCell>
<TableCell hasBadge={false} level="Operator" tags="[object Object]" hasTitle suffix="%" icon="20:2617" subtitle="mona@example.com" scoreMax="out of 5" title="Mona Adly" hasCaption={false} hasDeleteAction hasLink={false} score="3.8" hasSuffix hasSecondaryBadge={false} type="badge" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasLink={false} hasCaption={false} suffix="%" hasDeleteAction hasTitle tags="[object Object]" hasSecondaryBadge={false} subtitle="mona@example.com" title="Mona Adly" scoreMax="out of 5" icon="20:2617" hasSuffix level="Operator" score="3.8" type="menu" align="start" captionTone="secondary">Human resources</TableCell>
```

Title Case headers and numbers aligned to the end. Users scan the column and compare numbers digit by digit.

### Don't

```jsx
<TableHeaderCell type="checkbox" sort="none" align="start">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="unsorted" align="start">NAME</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="end">TOTAL USERS</TableHeaderCell>
<TableHeaderCell type="text" sort="descending" align="start">DATE ADDED</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="start">STATUS</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="end">ACTIONS</TableHeaderCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell tags="[object Object]" hasBadge={false} level="Operator" suffix="%" hasLink={false} hasSuffix icon="20:2617" hasDeleteAction scoreMax="out of 5" subtitle="hana@nulyne.gov" title="Huda Majid" hasTitle hasCaption={false} score="3.8" hasSecondaryBadge={false} type="avatar" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasCaption={false} tags="[object Object]" hasSuffix hasDeleteAction subtitle="mona@example.com" icon="20:2617" hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" hasLink={false} title="Mona Adly" suffix="%" type="text" align="end" captionTone="secondary">8</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">09/02/2025</TableCell>
<TableCell hasBadge={false} hasTitle hasSuffix icon="20:2617" level="Operator" hasDeleteAction subtitle="mona@example.com" title="Mona Adly" tags="[object Object]" hasLink={false} hasSecondaryBadge={false} suffix="%" scoreMax="out of 5" hasCaption={false} score="3.8" type="badge" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasCaption={false} level="Operator" hasSuffix hasLink={false} suffix="%" icon="20:2617" hasTitle hasDeleteAction score="3.8" scoreMax="out of 5" tags="[object Object]" hasSecondaryBadge={false} subtitle="mona@example.com" title="Mona Adly" type="menu" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell score="3.8" hasLink={false} suffix="%" tags="[object Object]" icon="20:2617" hasTitle level="Operator" hasSecondaryBadge={false} scoreMax="out of 5" hasBadge={false} hasDeleteAction subtitle="mona@example.com" hasCaption={false} hasSuffix title="Mona Adly" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell tags="[object Object]" level="Operator" hasTitle hasLink={false} hasBadge={false} hasSuffix icon="20:2617" title="Nadia Samir" suffix="%" hasDeleteAction hasCaption={false} hasSecondaryBadge={false} subtitle="omar@nulyne.gov" scoreMax="out of 5" score="3.8" type="avatar" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} suffix="%" icon="20:2617" hasLink={false} level="Operator" hasSecondaryBadge={false} subtitle="mona@example.com" scoreMax="out of 5" hasDeleteAction hasTitle hasSuffix hasCaption={false} tags="[object Object]" score="3.8" title="Mona Adly" type="text" align="end" captionTone="secondary">5</TableCell>
<TableCell hasBadge={false} hasLink={false} hasTitle tags="[object Object]" hasCaption={false} hasSuffix hasDeleteAction suffix="%" hasSecondaryBadge={false} scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" title="Mona Adly" icon="20:2617" type="text" align="start" captionTone="secondary">25/01/2026</TableCell>
<TableCell hasBadge={false} level="Operator" tags="[object Object]" hasTitle suffix="%" icon="20:2617" subtitle="mona@example.com" scoreMax="out of 5" title="Mona Adly" hasCaption={false} hasDeleteAction hasLink={false} score="3.8" hasSuffix hasSecondaryBadge={false} type="badge" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasLink={false} hasCaption={false} suffix="%" hasDeleteAction hasTitle tags="[object Object]" hasSecondaryBadge={false} subtitle="mona@example.com" title="Mona Adly" scoreMax="out of 5" icon="20:2617" hasSuffix level="Operator" score="3.8" type="menu" align="start" captionTone="secondary">Human resources</TableCell>
```

Don't write headers in capitals ("DATE ADDED"). Capitals are slower to read and Arabic has no capitals, so the two languages stop matching.

## TableHeaderCell

TableHeaderCell: covered by this container (it has no docs container of its own). Table header cell. Code: &lt;th scope="col" aria-sort="none|ascending|descending"&gt;; sortable headers are buttons. Text: bodyStrong.md, bg.surfaceSunken, bottom border.default.  
Code: &lt;TableHeaderCell type sort align /&gt;
