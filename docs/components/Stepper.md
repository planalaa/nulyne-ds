---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"153:24","name":"Stepper · docs","page":"Stepper","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=153-24"}
covers: [{"set":"Stepper","id":"152:68"},{"set":"StepItem","id":"152:31","section":"StepItem · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:251e0b3691ade3b2"
body-hash: "sha256:2e6715eb3a8e9963"
lint: []
---
## Overview

Stepper · StepItem

Shows progress through a multi-step flow that must be done in order, e.g. creating an assessment: Configuration → Questions → Participants. Not in Insights or the old kit; built from NuLyne tokens (Strategy only shows the need).

StepItem: indicator 32 (radius.full) + label below. complete = bg.primary + check · current = 2px border.info ring, number text.link, label bodyStrong.md · upcoming = border.default, text.secondary. Connectors: border.default, bg.primary after a completed step.

Rules: 3–6 steps with short noun labels · only completed steps are clickable (to go back) · the current step is always visible · use Tabs, not a Stepper, when sections can be visited in any order · RTL: first step on the right · code: &lt;ol&gt; with aria-current="step" on the current step.

## Changes from the reference

| Area | Reference | NuLyne v1 | Why |
|---|---|---|---|
| Component | not in Insights or the old kit; Strategy has a "Desktop Stepper" (cyan outlined current step) | StepItem + Stepper from NuLyne tokens | Insights + old kit are the reference (Alaa); Strategy only shows the need. |
| Colours | — | bg.primary (complete) · border.info (current) · border.default (upcoming) | Main action colour for progress; greys for what is next. |
| Stacked description (7 Dec) | Strategy Analysis reference | label + description: layout=stacked now shows the description under the label (hasDescription), centred under the indicator. Strategy Analysis drafts use stacked steps. | New in v0.5 (Strategy Analysis). |

## Anatomy

```jsx
<Stepper steps="[object Object]" orientation="horizontal" count="3">Configuration</Stepper>
```

1  Complete: bg.primary indicator + check (stepper.iconSize 16, icon.onPrimary)  
2  Current: bg.surface, 2px border.info, number bodyStrong.md text.link  
3  Upcoming: border.default, number + label text.secondary  
4  Label: body.md (current bodyStrong.md), gap space.xs  
5  Connector: 2px, border.default; bg.primary after a completed step

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| StepItem · state | — (from activeStep) | complete · current · upcoming |
| StepItem · label / number (+Ar) | steps[].label | string |
| Stepper · dir | — (follows page dir) | ltr · rtl |
| — | activeStep, onStepClick | number, fn (completed steps only) |
| Stepper · orientation (horizontal · vertical) · steps slot | orientation | vertical: StepItem layout=inline stacked with space.md; put the current step’s content in the slot under its StepItem, indented 44 (23 Nov) |
| StepItem · layout (stacked · inline) · description / descriptionAr · hasDescription | layout, description | inline: indicator on the start, title + description (body.xs text.secondary) — vertical steppers only |

## Do / Don't

### Do

```jsx
<Stepper steps="[object Object]" orientation="horizontal" count="3">Configuration</Stepper>
```

Use a stepper when steps must be done in order. Users see where they are and how much is left.

### Don't

```jsx
<Tabs count="4" variant="segmented">Overview</Tabs>
```

Don't use a stepper for sections that can be opened in any order, like Overview / Pillar analysis. Use Tabs; a stepper would suggest a forced order.

## StepItem

StepItem: covered by this container (it has no docs container of its own). One step of a Stepper. state: complete (bg.primary + check icon.onPrimary) · current (bg.surface, 2px border.info, number text.link, label bodyStrong.md) · upcoming (bg.surface, border.default, number and label…  
Code: &lt;StepItem label number description hasDescription layout state /&gt;
