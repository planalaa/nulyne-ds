---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"106:15","name":"ButtonGroup · docs","page":"ButtonGroup","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=106-15"}
covers: [{"set":"ButtonGroup","id":"103:324"},{"set":"ButtonGroupItem","id":"103:291","section":"ButtonGroupItem · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:0795ee1f78ab18a9"
body-hash: "sha256:10abbc9cf8f33202"
lint: []
---
## Overview

ButtonGroup · ButtonGroupItem

Connected segments for one setting (Weekly / Monthly / Yearly), a set of view options (Score / Level / Date / Status) or related actions such as previous / next. Rebuilt from the old kit Button Group, used on about 13 old-kit screens (Template, Score Scales, Pillars, Assessments).

Item: no fill, border.strong, text.primary, radius.sm on the outer corners only; borders collapse between items. Selected: bg.brand (navy) + text.onPrimary, as the old kit. Sizes sm / md / lg = Button heights, padding and text.

ButtonGroup vs Tabs: Tabs switch between views of content inside a page; ButtonGroup changes one setting or filter of the same view, or groups related actions.

Rules: 2–5 items · same size and content type in one group · for a single choice exactly one item is selected · icon-only items need aria-label and a Tooltip · position is logical (start = right in RTL) · code: role="group" (actions) or role="radiogroup" + aria-checked (single choice).

## Changes from the reference

| Area | Old kit Button Group | NuLyne v1 | Why |
|---|---|---|---|
| Styles | Default · Leading · Middle · Trailing · No divider | position: only · start · middle · end | Logical names for RTL; "No divider" dropped, borders collapse automatically. Agreed with Alaa. |
| Height and text | 35px, 12 Regular #040404, padding 12 / 10 | sm 32 · md 36 · lg 40, Button text and padding per size, text.primary | Lines up with Buttons and inputs; old 35 → md. |
| Border | #BFBFBF | border.strong #808080 | WCAG AA for control borders (3:1), as inputs. Approved by Mustafa. |
| Selected | #1E2E44 fill + white text (overridden by hand) | state=selected: bg.brand + text.onPrimary | Same look, now a real state. |
| Focus | — | focus.ring | Added for keyboard users. |
| Arabic / RTL | — | dir=rtl variants; start on the right | Added for Arabic support. |
| Not built | hover, disabled | — | Not in the reference; kept strict. |

## Anatomy

```jsx
<ButtonGroupItem hasIcon={false} hasLabel position="start" size="md">Weekly</ButtonGroupItem>
<ButtonGroupItem hasLabel hasIcon={false} position="middle" size="md">Monthly</ButtonGroupItem>
<ButtonGroupItem hasIcon={false} hasLabel position="end" size="md">Yearly</ButtonGroupItem>
<ButtonGroupItem icon={ChevronLeft} hasLabel={false} hasIcon position="start" size="md" />
<ButtonGroupItem icon={ChevronRight} hasIcon hasLabel={false} position="end" size="md" />
<ButtonGroupItem hasIcon={false} hasLabel position="only" size="md">Export</ButtonGroupItem>
```

1  Item: height control.height, padding button.padding.inlineStart / inlineEnd, gap space.xs  
2  Border: border.strong 1px; shared between items (start has all sides, middle / end have no start side)  
3  Corners: radius.sm on the outer corners only (start, end, only)  
4  Selected: bg.brand + text.onPrimary / icon.onPrimary  
5  Label: Button text per size (md body.md 14) · optional icon button.iconSize, or icon-only  
6  Focus: focus.ring

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| Item · position | — (from order: :first-child / :last-child) | only · start · middle · end |
| Item · state | selected (value); focus from the browser | default · selected · focus |
| Item · size | size (on ButtonGroup) | sm · md · lg |
| Item · label / labelAr / hasLabel | children | string; icon-only → aria-label required |
| Item · hasIcon + icon | icon | ReactNode (lucide) |
| ButtonGroup · dir | — (follows page dir) | ltr · rtl |
| — | value / onChange (single choice) or onClick per item (actions) | radiogroup vs group |

## Do / Don't

### Do

```jsx
<ButtonGroupItem hasIcon={false} hasLabel position="start" size="md">Weekly</ButtonGroupItem>
<ButtonGroupItem hasLabel hasIcon={false} position="middle" size="md">Monthly</ButtonGroupItem>
<ButtonGroupItem hasIcon={false} hasLabel position="end" size="md">Yearly</ButtonGroupItem>
```

Use a ButtonGroup to change one setting of the current view, like the period of a chart. The options stay visible and switching is one click.

### Don't

```jsx
<ButtonGroupItem hasIcon={false} hasLabel position="start" size="md">Overview</ButtonGroupItem>
<ButtonGroupItem hasLabel hasIcon={false} position="middle" size="md">Pillar analysis</ButtonGroupItem>
<ButtonGroupItem hasIcon={false} hasLabel position="end" size="md">Gap analysis</ButtonGroupItem>
```

Don't use it to switch between sections of a page. That is navigation between views; use Tabs so screen readers announce tabs and panels.

### Do

```jsx
<ButtonGroupItem hasLabel hasIcon={false} position="start" size="md">Weekly</ButtonGroupItem>
<ButtonGroupItem hasIcon={false} hasLabel position="middle" size="md">Monthly</ButtonGroupItem>
<ButtonGroupItem hasIcon={false} hasLabel position="end" size="md">Yearly</ButtonGroupItem>
```

For a single choice, keep exactly one item selected. Users always see the current setting.

### Don't

```jsx
<ButtonGroupItem hasIcon={false} hasLabel position="start" size="md">Weekly</ButtonGroupItem>
<ButtonGroupItem hasLabel hasIcon={false} position="middle" size="md">Monthly</ButtonGroupItem>
<ButtonGroupItem hasIcon={false} hasLabel position="end" size="md">Yearly</ButtonGroupItem>
```

Don't select two items in a single-choice group. It is unclear which setting applies; use Checkboxes if several can be on.

## ButtonGroupItem

ButtonGroupItem: covered by this container (it has no docs container of its own). One segment of a ButtonGroup. position: start · middle · end · only (logical: start is on the right in RTL; borders collapse between items, radius.sm on outer corners only). state: default · selected (bg.brand + text.onPrimary) · focus (focus.ring). size sm / md / lg = Button heights, padding and text. Label and / or icon (icon-only for chevrons).  
Code: &lt;ButtonGroupItem value size hasLabel hasIcon icon&gt;Label&lt;/ButtonGroupItem&gt;
