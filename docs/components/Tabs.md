---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"96:19","name":"Tabs · docs","page":"Tabs","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=96-19"}
covers: [{"set":"Tabs","id":"94:133"},{"set":"Tab","id":"94:94","section":"Tab · covered here"}]
status: "stable"
exported: "2026-12-16"
source-hash: "sha256:6e03b1ce1937ec6a"
body-hash: "sha256:6f1a2a3197a4e8a3"
lint: []
---
## Overview

Tabs · Tab

Segmented tabs switch between views of the same content inside a page or card (Insights: Overview / Pillar analysis / Gap analysis / Participants; Department / Lists / Specific users). Rebuilt from the old kit Tabs and the Insights tablist.

Tabs = the track: bg.surfaceSunken, radius.sm, padding space.xs / space.2xs. Tab = one item: height control.height.md 36, padding space.sm, bodyStrong.md 14 Medium, text.primary. Selected tab: bg.surface + border.subtle + elevation/1.

States (as the reference): default · selected, plus focus for keyboard users. No hover or disabled, to stay strict.

Rules: 2–6 tabs · labels of 1–2 words in sentence case · one tab is always selected · keep the order fixed · RTL reverses the order (first tab on the right) · keyboard: Tab moves into the list, ← → move between tabs (reversed in RTL), Enter / Space selects. · icons (optional, as in Insights): all tabs in a group or none · 16px, gap space.2xs · the icon never replaces the label.

Two levels (from Strategy Builder): variant=underline for page sections (level 1: Overview · Strategy Elements), variant=segmented for views inside a section (level 2). Never stack two rows of the same variant. Optional count on any tab (hasCount + count): a 20px pill (tab/countSize), bg.primarySubtle, label.xs text.link, e.g. how many items each view holds.

Underline: no track fill, 1px border.subtle under the row, gap space.2xs. Tab padding space.md / space.sm (44 high); default bodyStrong.md text.secondary; selected title.xs text.link with a 2px border.info indicator; focus adds focus.ring.

## Changes from the reference

| Area | Reference | NuLyne v1 | Why |
|---|---|---|---|
| Track colour | #F3F4F6 (old kit and Insights) | bg.surfaceSunken | Nearest palette colour; no new token. |
| Tab height | 36 (old kit) / 37 (Insights) | control.height.md 36 | Shared height token; lines up with Buttons and inputs. |
| Tab padding | 16 (old kit) / 12 (Insights) | space.sm 12 | Insights is the live product. |
| Text | 14 Regular #141414 (old kit) / 14 Medium #212B37, selected #374151 (Insights) | bodyStrong.md 14 Medium, text.primary | Insights weight; near-identical darks merged into one token. |
| Selected border | none (old kit) / #E6E6E6 (Insights) | border.subtle | #E6E6E6 was merged into border.subtle. |
| Selected shadow | none (old kit) / y2 blur 8 at 8% (Insights) | elevation/1 | Nearest elevation token. |
| Focus | — | selected + focus.ring | Added: keyboard users must see which tab has focus (WCAG 2.4.7). |
| Leading icon | — (web); icons in Insights mobile tabs | optional, tab.iconSize 16 | Added as an option, off by default. |
| Arabic / RTL | — | dir=rtl variants, order reversed | Added for Arabic support. |
| Not built | Insights mobile cyan pill tabs; hover; disabled; underline tabs | — | Not in the web reference; add as appearance="pill" when mobile is designed. |
| Icon gap | 4 | space.xs (4) | Matches the reference. |
| Icon | 16, optional, same colour in every state | hasLeadingIcon · leadingIcon, tab.iconSize 16, colour kept | As the reference. |
| Level-1 tabs | Strategy Builder underline tabs: 14 Medium #6C7B98, selected 14 SemiBold #0E7490, 2px #15A3C7 line, 1px #E2E8F0 row border | variant=underline: text.secondary / title.xs text.link, 2px border.info, border.subtle | Strategy-only pattern built from our tokens; #0E7490 → text.link (nearest token). |
| Underline indicator contrast | #15A3C7 on white ≈ 2.9:1 | kept (border.info) | Exact Strategy colour; selection is also shown by text colour and weight, so colour is not the only cue. |
| Tab count | Strategy: 18px pill #CCE6EC, 10 Medium #069ABD | hasCount + count: tab/countSize 20, bg.primarySubtle, label.xs text.link | #069ABD fails AA on the tint; text.link passes. New token tab/countSize (size/20 since 16 Dec). |
| Tabs count=2 / 3 (7 Dec) | Strategy Analysis reference | new variants: The Tabs container now has 2- and 3-tab variants (segmented and underline). Use the container, not loose Tab instances, so the sunken track and selected shadow match. | New in v0.5 (Strategy Analysis). |

## Anatomy

```jsx
<Tabs count="4" variant="segmented">Overview</Tabs>
<Tab hasLeadingIcon={false} hasCount={false} variant="segmented">Overview</Tab>
```

1  Track: bg.surfaceSunken, radius.sm, padding space.xs / space.2xs  
2  Tab: height control.height.md, padding space.sm, gap space.2xs  
3  Label: bodyStrong.md 14 Medium, text.primary (Arabic ar/bodyStrong/md)  
4  Selected: bg.surface, border.subtle 1px, radius.sm, elevation/1  
5  Focus: focus.ring around the selected tab  
6  Leading icon (optional): tab.iconSize 16, icon.default

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| Tabs · dir | — (follows page dir) | ltr · rtl |
| Tabs · count | variant | 4 · 5 · 6 · tabs shown (default 4; Assessment Result: 5; Deployed Models result: 6). Replaces hasTab5 / hasTab6. Tabs holds 2–6. |
| — | value / onChange | id of the selected tab |
| Tab · state | selected (from Tabs value); focus from the browser | default · selected · focus |
| Tab · label / labelAr | label | string |
| Tab · hasLeadingIcon + leadingIcon | icon | ReactNode (lucide) |
| Tabs · variant, Tab · variant | variant | segmented · underline |
| Tab · hasCount + count / countAr | count | number (hidden when undefined) |
| — | role="tablist" / "tab" / "tabpanel", aria-selected, aria-controls | WAI-ARIA tabs pattern |

## Do / Don't

### Do

```jsx
<Tabs count="4" variant="segmented">Overview</Tabs>
```

Use tabs to switch between views of the same thing, like the sections of one assessment. Users stay in context and can compare views.

### Don't

```jsx
<Tabs count="4" variant="segmented">Step 1</Tabs>
```

Don't use tabs for steps that must be done in order. Tabs suggest any order is fine; use a Stepper for sequential flows.

### Do

```jsx
<Tabs count="4" variant="segmented">Department</Tabs>
```

Keep labels to one or two words. The track stays compact and labels can be scanned at a glance.

### Don't

```jsx
<Tabs count="4" variant="segmented">Assign to a whole department</Tabs>
```

Don't write long labels. The track overflows or wraps, and long labels are hard to compare.

### Do

```jsx
<Tabs count="4" variant="underline">Overview</Tabs>
<Tabs count="4" variant="segmented">Overview</Tabs>
```

Use underline for page sections and segmented for views inside the selected section. The two styles show which level the user is on.

### Don't

```jsx
<Tabs count="4" variant="segmented">Overview</Tabs>
<Tabs count="4" variant="segmented">Overview</Tabs>
```

Don't stack two rows of the same variant. Both rows look like the same level, so users can't tell which choice controls what (Strategy Details does this today).

## With icons

Light

```jsx
<Tabs count="4" variant="segmented">Overview</Tabs>
```

Dark

```jsx
<Tabs count="4" variant="segmented">Overview</Tabs>
```

RTL

```jsx
<Tabs count="4" variant="segmented">3</Tabs>
```

## Two levels and count

Light

```jsx
<Tabs count="4" variant="underline">Overview</Tabs>
<Tabs count="4" variant="segmented">Overview</Tabs>
```

Dark

```jsx
<Tabs count="4" variant="underline">Overview</Tabs>
<Tabs count="4" variant="segmented">Overview</Tabs>
```

RTL

```jsx
<Tabs count="4" variant="underline">3</Tabs>
<Tabs count="4" variant="segmented">3</Tabs>
```

## Tab

Tab: covered by this container (it has no docs container of its own). One tab in a Tabs track (old kit Tabs + Insights tablist). state: default · selected (bg.surface, border.subtle, elevation/1) · focus (selected + focus.ring; keyboard focus sits on the selected tab). Height control.height.md…  
Code: &lt;Tab label hasLeadingIcon leadingIcon hasCount count variant value /&gt;
