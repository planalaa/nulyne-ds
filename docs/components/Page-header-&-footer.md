---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"240:56","name":"Page header & footer · docs","page":"Page header & footer","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=240-56"}
covers: [{"set":"FormFooter","id":"239:122","section":"FormFooter · covered here"},{"set":"PageHeader","id":"239:55","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:2e8f0cbd5b02b7a6"
body-hash: "sha256:f68a2204bbde2b70"
lint: []
---
## Overview

PageHeader · FormFooter

PageHeader: the top of the page content, under the TopBar: page title, a short description and the page actions. FormFooter: a sticky bar at the bottom of long forms with Cancel, Save and Publish. From Insights: Assessment Models Library (951-12047) and New Pillar (951-14078).  
FormFooter · 30 Nov: hasMeta + meta slot (layout=bar): label / value pairs on the start side (label body.xs text.secondary, value bodyStrong.sm or a Badge), e.g. Builder Started · Strategy Status · Submit for Approval (Strategy Builder). Code: &lt;FormFooter meta={[{label, value}]} /&gt;.

PageHeader: title.lg text.primary · description body.md text.secondary · actions on the end, spaced Auto from the title: optional view toggle (hasViewToggle), optional secondary Button outline lg with icon (hasSecondaryAction, e.g. Share) and optional primary Button lg (hasPrimaryAction, e.g. Export Report), gap space.lg. FormFooter: bg.page, border.subtle on top, padding space.md / 40, actions slot at the end, gap space.md.  
Detail (type=detail, 24 Nov, from Strategy Workshop Details 120:11353): the title block and actions sit in a card (bg.surface, 1px border.subtle, radius.md, padding space.lg, no shadow); optional back link above (hasBackLink: Link default + arrow-left, space.lg above the card); no view toggle; actions usually Edit = Button neutral and Delete = Button errorOutline.

Rules: one PageHeader per page, its title = the page name · one primary action in the header; others go in a menu · FormFooter only on long forms (more than one screen); short forms keep their buttons in place · footer order: Cancel (ghost) · Save draft (secondary) · Publish / Save (primary) on the end · RTL: title on the right, actions on the left, chevrons flip. · Record pages (one workshop, KPI, program…) use type=detail; list and form pages use default · Page-level Alerts (e.g. Draft Mode) go above the back link and Tabs below the header, both outside PageHeader.

Code: PageHeader title is the page &lt;h1&gt;; FormFooter is position: sticky; bottom: 0 inside the content area; the primary button submits the form.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Description | 14 Regular #A3ADBE | body.md text.secondary | #A3ADBE fails AA. |
| Title–description gap | 14 | space.sm (12) | Spacing token. |
| Header actions | view toggle 36 squares + Button 40 | ButtonGroup icon-only view toggle + Button outline lg (Share) + Button primary lg, each optional (hasViewToggle, hasSecondaryAction, hasPrimaryAction) | Existing components; any page action fits. |
| Footer background / border | #FBFCFD · top #ECF3FB | bg.page · border.subtle | Nearest tokens. |
| Footer padding | 14 / 40 | space.md / 40 (topBar.paddingInlineEnd) | Same 40 as the TopBar. |
| Footer buttons | Cancel · "Save Pillar" (cyan tint + grey border) · Publish › | ghost · secondary · primary lg with chevron | Existing Button variants; the grey border is not in our secondary. |
| Detail header (Strategy) | Card with title 24 SemiBold, Draft badge, "Assessment: …" line, Edit (white button) and Delete (red text); "Back to Workshops" link #15A3C7 above | type=detail: same card; title 20 (title.lg) as every page built from Insights; back link text.link #0081A1 (contrast); Delete = Button errorOutline (new) | Alaa, 24 Nov: match what we already have; keep link contrast |
| FormFooter · hasPrimaryAction | Strategy Details bottom bar shows meta only, no button | hasPrimaryAction BOOLEAN (default on); meta-only bars turn it off (1 Dec) | Meta-only status bars (Strategy Details, 1 Dec) need a footer without an action. |
| hasControl (6 Dec) | Strategy Analysis reference | boolean: Exposed Select ("Saved view", 240 wide) before the actions; actions align to the bottom. | New in v0.5 (Strategy Analysis). |
| tertiaryAction (6 Dec) | Strategy Analysis reference | exposed Button: Default PageHeader variants now have a third action (hasTertiaryAction). | New in v0.5 (Strategy Analysis). |

## Anatomy

*Example (PageHeader): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=240-130).*

*Example (FormFooter): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=240-150).*

1  PageHeader title: title.lg text.primary  
2  Description: body.md text.secondary (hasDescription)  
3  Actions (fixed): view toggle (hasViewToggle) + Button outline lg (hasSecondaryAction) + Button primary lg (hasPrimaryAction), gap space.lg; spaced Auto from the title  
4  FormFooter: bg.page, border.subtle top, padding space.md / 40  
5  Footer actions (fixed): cancelAction ghost (hasCancelAction) · secondaryAction secondary (hasSecondaryAction) · primaryAction primary, all Button lg and exposed, gap space.md, on the end side  
6  Detail (type=detail): backLink (Link default) above · card (bg.surface, 1px border.subtle, radius.md, padding space.lg, no shadow) holding title block + actions; no view toggle

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| PageHeader · title / titleAr | title | string |
| PageHeader · hasBadge + badge (exposed) | badge | Badge after the title, e.g. “Built-in” on a model page (23 Nov) |
| PageHeader · description / descriptionAr · hasDescription | description | string · boolean |
| PageHeader · hasViewToggle / hasSecondaryAction / hasPrimaryAction | viewToggle, secondaryAction, primaryAction (optional) | true / false · gridItem, listItem, secondaryAction and primaryAction are exposed: set selected view and button label from the PageHeader |
| FormFooter · hasCancelAction / hasSecondaryAction | boolean, default true | cancelAction, secondaryAction, primaryAction are exposed Buttons: change label / state per instance (e.g. primary “Finish” in builders). Primary always shown. |
| all · dir | — (follows page dir) | ltr · rtl |
| PageHeader · type (variant) | variant="default" \| "detail" | default · detail (record pages) |
| PageHeader · hasBackLink (boolean, detail only) + backLink exposed | backLink={{ label, href }} | true · "Back to …", arrow-left (the RTL Link rotates it to point right) |
| hasBreadcrumb + breadcrumb (detail) | breadcrumb | Breadcrumb items; replaces the back link |
| hasTertiaryAction + tertiaryAction (detail) | tertiaryAction | Button, before the secondary action |
| hasMeta + meta slot (detail) | meta | text items separated by “·” |
| hasStatusRow + statusRow slot (detail) | statusRow | Badges (Lifecycle / Validation / Deployment) |
| hasAlert + alert (detail) | alert | Alert, bottom of the card |

## Do / Don't

### Do

*Example (PageHeader): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=240-217).*

One primary action in the header. Users see the main thing they can do on this page.

### Don't

*Example (PageHeader): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=240-240).*

Don't put several primary buttons in the header. They compete, so users stop to decide; move secondary actions to a menu or outline buttons.

## FormFooter

FormFooter: covered by this container (it has no docs container of its own). Sticky action bar at the bottom of long forms (Insights New Pillar). bg.page, border.subtle on top, padding space.md / 40. Actions slot aligned to the end: Cancel (ghost) · Save (secondary) · Publish (primary).  
Code: &lt;FormFooter cancelAction secondaryAction primaryAction message meta layout /&gt;
