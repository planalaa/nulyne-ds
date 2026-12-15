---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"252:32","name":"Activity & RACI · docs","page":"Activity & RACI","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=252-32"}
covers: [{"set":"FactCard","id":"251:83","section":"FactCard · covered here"},{"set":"RaciCell","id":"251:108","section":"RaciCell · covered here"},{"set":"ActivityItem","id":"251:33","section":"ActivityItem · covered here"},{"set":"MetricCard","id":"251:74","section":"MetricCard · covered here"},{"set":"BarListItem","id":"251:100","section":"BarListItem · covered here"},{"set":"RaciRow","id":"251:169","section":"RaciRow · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:2add17e7560b1cec"
body-hash: "sha256:69fe80375175d48c"
lint: []
---
## Overview

ActivityItem · MetricCard · FactCard · BarListItem · RaciRow · RaciCell

Components from the Strategy (Blueprint) project workspace. Not in Insights or the old kit: the shapes follow Strategy, and every colour, size and space uses our tokens (Alaa, 12 Nov).

ActivityItem: a comment (meta in text.link) or an update (Badge "Update" + meta) with its text · MetricCard: a label and a status value coloured by tone · FactCard: a small labelled fact · BarListItem: a ranked row with label, value and ProgressBar · RaciRow + RaciCell: the "My permissions" RACI matrix (header, rows with allowed / not-allowed cells, and a note row such as "System auto-logged").

Rules: activity lists are newest first and say who and when · MetricCard tone follows the status (success on track, warning at risk, error off track) · RACI: R / A / C / I always in this order; a check = allowed, a dash = not allowed; a note row spans the four cells · RTL: columns mirror (R on the right), Latin digits.

Code: activity = &lt;ol&gt; of &lt;li&gt;, time in &lt;time&gt;; RACI = a real &lt;table&gt;, header cells with &lt;abbr title="Responsible"&gt; etc., each cell has visually hidden text "Allowed" / "Not allowed".

## Changes from the reference

| Area | Strategy | NuLyne v1 | Why |
|---|---|---|---|
| Borders / radius | #E5E7EB · #E2E2E2, radius 6 / 8 | border.subtle, radius.md (rows radius.sm) | Tokens. |
| Meta / RACI letters | #069ABD 14 SemiBold · 11 SemiBold | text.link · bodyStrong.md / title.xs | #069ABD is not a text token; 11 is below the Arabic minimum. |
| Grey text | #808080 · #6C7B98 | text.secondary | AA. |
| Metric value | 22 SemiBold #D97706 | title.lg (20 SemiBold), tone text.success · warning · error · info | Type scale; tone tokens. |
| RACI marks | text "✓" and "—" (the ✓ glyph did not render) | RaciCell: check icon.link · minus icon.disabled | Icons render everywhere and carry hidden text. |
| Performance track | #F2F5F9, 8 | ProgressBar md | Existing component. |
| Padding | 10 / 14 · 12 / 14 · 18 | space.sm / space.md · space.md | Spacing tokens. |
| MetricCard · surface=tinted | KPI tiles per year: horizontal, tinted background, big value in the tone colour (cyan / blue / purple / green) | surface=tinted; tones info · brand · accent · success; value heading.md; reference blue maps to brand (decided 1 Dec) | Spacing tokens. |
| MetricCard · hasProgress (7 Dec) | Project workspace reference | boolean: ProgressBar sm under the value (Project performance 52%). | New in v0.5 (Project workspace). |
| MetricCard · surface=outline, hasHelp (7 Dec) | Project workspace reference | outline: border.info, no fill (KPI result tiles). hasHelp: help icon after the label opens a Tooltip, placement=bottom, beak on the icon. | New in v0.5 (Project workspace). |
| ActivityItem · type=change (7 Dec) | Project workspace reference | Badge + meta row, then a changes slot of ChangeLine (status, budget and KPI history). Lines grouped per reference line, joined by "•". | New in v0.5 (Project workspace). |
| ChangeLine (7 Dec) | Project workspace reference | label · old → new (new value bodyStrong); tone=muted for derived values (Utilization, Variance). Own docs frame on this page. | New in v0.5 (Project workspace). |
| BarListItem · 8 Dec | Delayed cards: bar with plan marker, 'Plan 68% · …' caption, '−21 pts' badge | hasPlanMarker, hasMeta + caption/captionAr, hasDelta (exposed delta Badge) | One component for actual vs plan rows |

## Anatomy

```jsx
<ActivityItem changes="[object Object]" meta="Jun 12 · Head of Dept 1 · A" type="comment">Please prioritize the vendor clause review before the Jun 20 checkpoint.</ActivityItem>
<ActivityItem changes="[object Object]" meta="Jun 12, 14:45 · R. Youssef (R)" type="update">Auto-routing cut average response by 3 hrs; halfway to the 8-hr target.</ActivityItem>
<RaciRow note="System auto-logged" action="Edit KPI parameters" columnLabel="Action" variant="header">Action</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="View project, KPIs & history" variant="row">View project, KPIs & history</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="Edit KPI parameters" variant="row">Edit KPI parameters</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="Edit Budget (approved)" variant="row">Edit Budget (approved)</RaciRow>
<RaciRow note="System auto-logged" columnLabel="Action" action="KPI value changes" variant="note">KPI value changes</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="Comment at project level" variant="row">Comment at project level</RaciRow>
<MetricCard hasProgress={false} hasDetail={false} hasHelp={false} value="At risk" tone="warning" surface="card">Project status</MetricCard>
<FactCard subtitle="Description" tone="neutral">Published · v.2</FactCard>
<BarListItem caption="Plan 68% · 2 projects, 1 goal delayed" hasMeta={false} value="14.8M" hasPlanMarker={false} hasDelta tone="neutral" size="md">Digital Innovation</BarListItem>
```

ActivityItem: bg.surface, border.subtle, radius.md, padding space.sm / space.md · meta bodyStrong.md text.link (comment) or Badge + body.md text.secondary (update) · text body.md  
MetricCard: 1px border.subtle (tinted: border.&lt;tone&gt;Subtle), no shadow, padding space.md · label bodyStrong.md text.secondary · value title.lg by tone  
FactCard: border.subtle, radius.md · label title.xs · subtitle body.md text.secondary · text body.md  
BarListItem: label bodyStrong.md · value title.xs · ProgressBar md, gap space.xs  
RaciRow: border.subtle, radius.sm, padding space.sm · header bg.surfaceSunken, letters title.xs text.link · RaciCell 48 wide  
FactCard tone (29 Nov): neutral = bg.surface + border.subtle; warning / success = bg.&lt;tone&gt;Subtle + border.&lt;tone&gt;Subtle (14 Dec). Version compare: Published neutral · Submitted warning · Proposal success.

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| ActivityItem · type · meta · text (+Ar) | type · author, role, date · body | comment · update |
| MetricCard · tone · label · value · detail (+Ar) · hasDetail | status · label · value | default · success · warning · error · info |
| FactCard · label · subtitle · text (+Ar) · tone neutral \| warning \| success (29 Nov) | title · field · value | string |
| BarListItem · label · value (+Ar) · bar value | label · value · percent | string · 0–100 |
| BarListItem · tone / size | default \| success \| warning \| error · md \| sm | 6 Dec: bar fill follows status (bg.progressSuccess / Warning / Error); size sm (6) for dashboard cards (Strategy Dashboard). |
| RaciRow · variant · action · columnLabel · note (+Ar) | row type · action | header · row · note |
| RaciCell · state | permission | allowed · denied · none |
| all · dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<RaciRow note="System auto-logged" action="Edit KPI parameters" columnLabel="Action" variant="header">Action</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="View project, KPIs & history" variant="row">View project, KPIs & history</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="Edit KPI parameters" variant="row">Edit KPI parameters</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="Edit Budget (approved)" variant="row">Edit Budget (approved)</RaciRow>
<RaciRow note="System auto-logged" columnLabel="Action" action="KPI value changes" variant="note">KPI value changes</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="Comment at project level" variant="row">Comment at project level</RaciRow>
```

Check = allowed, dash = not allowed, in the fixed R · A · C · I order. Users read their permissions across one row.

### Don't

```jsx
<RaciRow note="System auto-logged" action="Edit KPI parameters" columnLabel="Action" variant="header">Action</RaciRow>
<RaciRow columnLabel="Action" note="System auto-logged" action="Edit KPI parameters" variant="row">Edit KPI parameters</RaciRow>
```

Don't leave cells empty when a permission is denied. An empty cell reads as "not decided"; always show the dash.

## RACI assignment · Table pattern

Where: Edit Strategy and Strategy Builder (department level and employee level). The user assigns R / A / C / I by ticking checkboxes. This is a form field, not the read-only RaciRow above.

Build it from Table parts, no new component: TableHeaderCell align=center for R / A / C / I, TableCell type=checkbox (the checkbox is exposed, set checked on the instance), TableCell type=text for Department, TableCell type=twoLine for Member (name + job title, no avatar). Set the checkbox cell's inline-end border to 0 here: that divider is for the row-selection column in data tables, and RACI columns have none.

Rules: R / A / C / I always in this order, columns centred; a row can hold more than one role; the field label ends with * when required. Which roles are required is a product rule, not a DS rule.

Code: a &lt;table&gt; inside a &lt;fieldset&gt; with a &lt;legend&gt; (the field label); each checkbox has an aria-label such as "Digital Office, Responsible". RTL: columns mirror, Member / Department on the right.

Light · department level

RACI · department level *

```jsx
<TableHeaderCell type="text" sort="none" align="start">Department</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">R</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">A</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">C</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">I</TableHeaderCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">Digital Office</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">Strategy & Planning</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">Beneficiary Experience</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
```

Dark · employee level

RACI · employee level *

```jsx
<TableHeaderCell type="text" sort="none" align="start">Member</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="start">Department</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">R</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">A</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">C</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">I</TableHeaderCell>
<TableCell level="Operator" hasSecondaryBadge={false} suffix="%" hasCaption={false} tags="[object Object]" hasTitle hasDeleteAction icon="20:2617" hasBadge={false} title="Hadi Karim" scoreMax="out of 5" score="3.8" hasSuffix hasLink={false} subtitle="Project Manager" type="twoLine" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">PMO</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell level="Operator" hasSecondaryBadge={false} suffix="%" hasCaption={false} tags="[object Object]" hasTitle hasDeleteAction icon="20:2617" hasBadge={false} title="Dana Kamal" scoreMax="out of 5" score="3.8" hasSuffix hasLink={false} subtitle="Senior Engineer" type="twoLine" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">Digital Office</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell level="Operator" hasSecondaryBadge={false} suffix="%" hasCaption={false} tags="[object Object]" hasTitle hasDeleteAction icon="20:2617" hasBadge={false} title="Omar Nabil" scoreMax="out of 5" score="3.8" hasSuffix hasLink={false} subtitle="Product Manager" type="twoLine" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} hasSuffix suffix="%" hasCaption={false} level="Operator" scoreMax="out of 5" hasDeleteAction hasTitle subtitle="mona@example.com" score="3.8" hasSecondaryBadge={false} tags="[object Object]" icon="20:2617" title="Mona Adly" hasLink={false} type="text" align="start" captionTone="secondary">Digital Office</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" hasTitle hasLink={false} hasCaption={false} tags="[object Object]" icon="20:2617" suffix="%" hasDeleteAction hasSecondaryBadge={false} scoreMax="out of 5" score="3.8" title="Mona Adly" hasSuffix subtitle="mona@example.com" type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
```

RTL · employee level

مصفوفة RACI · مستوى الموظف *

```jsx
<TableHeaderCell type="text" sort="none" align="center">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="center">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="start">Name</TableHeaderCell>
<TableHeaderCell type="text" sort="none" align="start">Name</TableHeaderCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" suffix="%" hasTitle hasDeleteAction tags="[object Object]" icon="20:2617" hasSecondaryBadge={false} hasCaption={false} hasSuffix title="Mona Adly" score="3.8" hasLink={false} scoreMax="out of 5" subtitle="mona@example.com" type="text" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell level="Operator" subtitle="mona@example.com" suffix="%" hasCaption={false} tags="[object Object]" hasSuffix icon="20:2617" hasTitle hasDeleteAction hasSecondaryBadge={false} hasLink={false} score="3.8" scoreMax="out of 5" title="Mona Adly" hasBadge={false} type="twoLine" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" suffix="%" hasTitle hasDeleteAction tags="[object Object]" icon="20:2617" hasSecondaryBadge={false} hasCaption={false} hasSuffix title="Mona Adly" score="3.8" hasLink={false} scoreMax="out of 5" subtitle="mona@example.com" type="text" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell level="Operator" subtitle="mona@example.com" suffix="%" hasCaption={false} tags="[object Object]" hasSuffix icon="20:2617" hasTitle hasDeleteAction hasSecondaryBadge={false} hasLink={false} score="3.8" scoreMax="out of 5" title="Mona Adly" hasBadge={false} type="twoLine" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasTitle hasSuffix tags="[object Object]" suffix="%" hasLink={false} title="Mona Adly" hasDeleteAction hasSecondaryBadge={false} hasCaption={false} icon="20:2617" scoreMax="out of 5" subtitle="mona@example.com" level="Operator" score="3.8" hasBadge={false} type="checkbox" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell hasBadge={false} level="Operator" suffix="%" hasTitle hasDeleteAction tags="[object Object]" icon="20:2617" hasSecondaryBadge={false} hasCaption={false} hasSuffix title="Mona Adly" score="3.8" hasLink={false} scoreMax="out of 5" subtitle="mona@example.com" type="text" align="start" captionTone="secondary">Human resources</TableCell>
<TableCell level="Operator" subtitle="mona@example.com" suffix="%" hasCaption={false} tags="[object Object]" hasSuffix icon="20:2617" hasTitle hasDeleteAction hasSecondaryBadge={false} hasLink={false} score="3.8" scoreMax="out of 5" title="Mona Adly" hasBadge={false} type="twoLine" align="start" captionTone="secondary">Human resources</TableCell>
```

## FactCard

FactCard: covered by this container (it has no docs container of its own). Small labelled fact (Strategy Fact Card): label, field name, value text. tone (29 Nov): neutral (bg.surface + border.subtle, default) | warning | success (bg.&lt;tone&gt;Subtle + border.&lt;tone&gt;Subtle) — version boxes in the Change Package…  
Code: &lt;FactCard label subtitle tone /&gt;

## RaciCell

RaciCell: covered by this container (it has no docs container of its own). One R / A / C / I cell: allowed (check, icon.link) · denied (minus, icon.disabled) · none. Code: an icon with visually hidden text "Allowed" / "Not allowed".  
Code: &lt;RaciCell state /&gt;

## ActivityItem

ActivityItem: covered by this container (it has no docs container of its own). Comment or update in a project / KPI history (Strategy RACI Workspace). Code: &lt;li&gt; in an &lt;ol&gt; ordered newest first; time in &lt;time datetime&gt;.  
Code: &lt;ActivityItem meta changes type dateTime /&gt;

## MetricCard

MetricCard: covered by this container (it has no docs container of its own). Status or value tile (Strategy RACI Workspace / Metric Card). tone colours the value. Use StatCard for numbers with an icon.  
Code: &lt;MetricCard label value detail hasDetail hasHelp helpLabel onHelp progress /&gt;

## BarListItem

BarListItem: covered by this container (it has no docs container of its own). Ranked bar row (Strategy Dashboard V2 / Performance row): label, value on the end, ProgressBar md below. Stack rows with gap space.md.  
Code: &lt;BarListItem label value progress plan caption delta tone size /&gt;

## RaciRow

RaciRow: covered by this container (it has no docs container of its own). Row of a RACI permissions matrix (Strategy "My Permissions on This Project"): action + R / A / C / I cells. variant header · row · note (one text across the four cells). Code: a real &lt;table&gt; with &lt;th scope="col"&gt; R A C I and…  
Code: &lt;RaciRow variant cells note /&gt;
