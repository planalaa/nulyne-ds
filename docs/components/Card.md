---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"194:198","name":"Card · docs","page":"Card","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=194-198"}
covers: [{"set":"Card","id":"193:703"},{"set":"CardHeader","id":"193:458","section":"CardHeader · covered here"},{"set":"CardText","id":"193:467","section":"CardText · covered here"},{"set":"CardMetaItem","id":"193:476","section":"CardMetaItem · covered here"},{"set":"CardMeta","id":"193:541","section":"CardMeta · covered here"},{"set":"CardDivider","id":"193:561","section":"CardDivider · covered here"},{"set":"CardProgress","id":"193:558","section":"CardProgress · covered here"},{"set":"CardActions","id":"193:630","section":"CardActions · covered here"},{"set":"SettingsLinkCard","id":"714:2471","section":"SettingsLinkCard · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:69d5793570f9ec50"
body-hash: "sha256:65dad764200b0bcd"
lint: ["held: Card.Header: code uses separate CardHeader etc.; held for front-end (F178)"]
---
## Overview

Groups one object (an assessment model, an assessment, a pillar) with its key facts and actions, in a grid. Rebuilt item by item from the Insights cards: Assessment Models (951-11805) and General Dashboard (1077-28445).

SettingsLinkCard (23 Nov): a link to another settings area (“Roles and Permissions” on Settings › Profile). bg.unread, 1px border.infoSubtle, radius.md, padding/gap space.md; icon 32 icon.info (swap: icon); title bodyStrong.md text.onPrimarySubtle; description body.xs text.secondary (hasDescription); action = Button primary md (exposed). Not a Card (no accent border, not clickable as a whole) and not an Alert (no status).  
SettingsLinkCard · 30 Nov: hasAction (boolean, default on). Off = no button; the whole card is the link (tinted look, e.g. “Start a New Workshop” in Create New Strategy). Code: &lt;SettingsLinkCard href action={false}&gt;.

Card is the container (1px border, radius, state, dir; no shadow) with one content slot. Fill the slot with Card parts, top to bottom: CardHeader (title md 16 / lg 18 Medium, badge, ⋮) · CardText (description or subtitle) · CardMeta (row or stacked items, icon 18) · CardDivider (solid between sections, dashed above two buttons) · CardProgress · CardText (updated) · CardActions (one full-width button with ›, or two).  
CardHeader · 30 Nov: variant badgePosition = below | end. end = Badge in the title row before the menu (RTL: menu · badge · title). Used by the Create New Strategy draft card. Code: badgePosition="below" | "end".

Rules: only Card parts in the slot, in the order above · one main action per card (primary, or secondary for "View …"); a second action is brandSubtle · title max 2 lines, description max 3 · cards in one grid use the same parts so heights match · a clickable card (the whole card opens a page) uses hover / focus and has no buttons · RTL: content mirrors, Latin digits.

Code: &lt;Card&gt; (article) with children &lt;Card.Header&gt; &lt;Card.Text&gt; &lt;Card.Meta&gt; &lt;Card.Divider&gt; &lt;Card.Progress&gt; &lt;Card.Actions&gt;; the Figma slot = children.

29 Nov: new variant state=selected (LTR + RTL): bg.unread + 1px border.info, no shadow — same as ScoreCard selected (Alaa, 29 Nov). For a card that is the current item in a list | detail layout, e.g. the Change Package change list. Content and slot are unchanged. (changed 29 Nov for contrast: text.secondary 5.54:1).

Code: aria-current="true" (or aria-selected inside a listbox). Selected is not a hover or focus style; it stays while the item is open.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Border | #5C67F7 at 20% · 0 6 16 / 5% | 1px border.accentSubtle (inside), no shadow | Border as Insights (Alaa, 12 Nov); shadow removed by the card rule (14 Dec). |
| Header padding | 18 top · 8 bottom · 16 sides | space.md · space.xs · space.md | Nearest spacing tokens (18 is not on the scale). |
| Large title | 18 Medium | bodyStrong.xl (18 Medium, new) | Exact match; new style (Alaa, 12 Nov). |
| Description / sub-line | 12 #6E829F (Regular / Medium) | body.xs / bodyStrong.xs text.secondary | #6E829F fails AA at 12px. |
| Meta | icon 18 · 12 Medium #808080 · gaps 5 / 12 / 10 | icon 18 icon.subtle · bodyStrong.xs text.secondary · space.2xs / space.sm / space.xs | #808080 fails AA; spacing tokens. |
| Dividers | solid #F0F0F0 · dashed #E5E7EB | CardDivider solid / dashed, border.subtle | #F0F0F0 = border.subtle; one colour for both. |
| Progress | "Progress:" #A0A4B0 · value #15A3C7 · track #D0EDF4 | text.secondary · text.info · ProgressBar md (grey track) | AA; the same ProgressBar as everywhere (Alaa, 12 Nov). |
| Two buttons | 33 high, 14 Regular, gap 16 | Button md (36), gap space.md | Nearest Button size, same 14 text (Alaa, 12 Nov: no new sizes). |
| One button | 44 high, chevron › | Button lg (40) secondary with chevron | Nearest Button size (Alaa, 12 Nov). |
| Dates | "Jan 28, 2026 - Feb 28, 2026" | 28 / 01 / 2026 – 28 / 02 / 2026 | dd / mm / yyyy rule (Alaa, 12 Nov; spacing 13 Dec). |
| States | none | hover · focus (clickable cards) | Alaa, 12 Nov. |
| surface=tinted (7 Dec) | Project workspace reference | bg.infoSubtle card: the related initiative in the Project workspace right rail (the goal card stays default). | New in v0.5 (Project workspace). |

## Anatomy

*Example (Card): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=194-375).*

1  Card: bg.surface, 1px border.accentSubtle (inside), radius.md, no shadow · slot "content"  
2  CardHeader size=lg: title bodyStrong.xl 18 · badge (hasBadge) · ⋮ (hasMenu)  
3  CardText type=subtitle: bodyStrong.xs text.secondary  
4  CardMeta layout=stacked: CardMetaItem icon 18 + bodyStrong.xs  
5  CardDivider variant=solid: border.subtle  
6  CardProgress: label · value text.info · ProgressBar md  
7  CardText type=description: "Updated 2d ago"  
8  CardActions actions=one: Button lg secondary + ›  
   CardMetaItem type=status: dot cardMetaItem/dotSize (8) in icon.&lt;tone&gt;, label body text.&lt;tone&gt;; used for change status in the Change Package list (29 Nov).

## Properties

| Component · Figma property | Code | Values |
|---|---|---|
| Card · state / dir | — (hover / focus from the browser) | default · hover · focus · ltr / rtl |
| Card · content (slot) | children | Card parts |
| CardHeader · size, title, hasBadge, hasMenu | &lt;Card.Header size title badge menu&gt; | md · lg |
| CardText · type, text | &lt;Card.Text variant&gt; | description · subtitle |
| CardMeta · layout, hasThirdItem; CardMetaItem · icon, label · CardMetaItem type (icon \| status) + tone (neutral \| info \| success \| warning \| error) — status = 8px dot icon.&lt;tone&gt; + label text.&lt;tone&gt; (29 Nov) | &lt;Card.Meta layout items&gt; | row · stacked |
| CardDivider · variant | &lt;Card.Divider variant&gt; | solid · dashed |
| CardProgress · label, value (+ ProgressBar value) | &lt;Card.Progress label value&gt; | string, 0–100 |
| CardActions · actions | &lt;Card.Actions&gt; | one · two |

## Do / Don't

### Do

*Example (Card): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=194-504).*

One main action (primary) and one secondary (brandSubtle). Users see at once what the card is for.

### Don't

*Example (Card): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=194-566).*

Don't use two primary buttons. Both look equally important, so users stop and compare instead of acting.

Do: one selected card per list. Don't: use selected for multi-select; use a checkbox (LibraryItem) instead.

## CardHeader

CardHeader: covered by this container (it has no docs container of its own). Card title row: title, optional badge and menu button. First part inside a Card.  
Code: &lt;CardHeader title badge hasMenu menuLabel onMenu badgePosition size /&gt;

## CardText

CardText: covered by this container (it has no docs container of its own). Card body text: description (body.sm) or subtitle (model name, cardText/subtitle).  
Code: &lt;CardText type /&gt;

## CardMetaItem

CardMetaItem: covered by this container (it has no docs container of its own). One meta line in a card: 18px icon + label (e.g. "7 Pillars"). type=status (29 Nov): coloured 8px dot (cardMetaItem/dotSize, icon.&lt;tone&gt;) + label in text.&lt;tone&gt;; tone = neutral | info | success | warning | error. Used for…  
Code: &lt;CardMetaItem label icon type tone /&gt;

## CardMeta

CardMeta: covered by this container (it has no docs container of its own). Row or stack of up to three CardMetaItems.  
Code: &lt;CardMeta layout /&gt;

## CardDivider

CardDivider: covered by this container (it has no docs container of its own). Divider line between card sections (solid or dashed).  
Code: &lt;CardDivider variant /&gt;

## CardProgress

CardProgress: covered by this container (it has no docs container of its own). Card progress: label + value above a ProgressBar.  
Code: &lt;CardProgress label valueText value tone /&gt;

## CardActions

CardActions: covered by this container (it has no docs container of its own). Card footer with one or two full-width Buttons.  
Code: &lt;CardActions /&gt;

## SettingsLinkCard

SettingsLinkCard: covered by this container (it has no docs container of its own). Link card to another settings area (“Manage …”). Insights Settings › Roles and Permissions. bg.unread, 1px border.infoSubtle, radius.md, padding/gap space.md; icon 32 icon.info; title bodyStrong.md text.onPrimarySubtle;…  
Code: &lt;SettingsLinkCard title description hasDescription icon hasAction action href /&gt;
