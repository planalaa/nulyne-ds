---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1092:2","name":"Tooltip · docs","page":"Tooltip","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1092-2"}
covers: [{"set":"Tooltip","id":"1091:37"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:c7fb057014cb320f"
body-hash: "sha256:4820dbd8f99901c9"
lint: []
---


## Overview

Short help text that opens next to its trigger on hover and on keyboard focus, and closes on blur, mouse leave or Esc. First use: the help icon on a disabled MenuItem (hasHelpIcon) explains why the action is not available (Strategy › Edit Strategy, 6026:22641 / 6026:22646).

Text only, one or two short sentences. No links or buttons: a tooltip closes when the pointer leaves, so its content cannot be clicked. If people need to act, use a Menu, Alert or Drawer instead.

The trigger must be focusable (a button or the help icon). A disabled item that has a reason stays focusable (aria-disabled, not disabled).

Open (Dark): bg.inverse is close to the Dark page colour, so the tooltip separates only slightly. Review with the Dark tuning (same as the elevation note).

## Changes from the reference

| Reference (Strategy) | DS | Why |
|---|---|---|
| #1B2B40 background | bg.inverse (#1B2B40, same) | Token |
| #F3F4F6 text, 14 Regular | text.inverse, font/body/md (14/20) | Token; Arabic uses font/ar/body/md |
| Radius 6, padding 12 / 14 | radius.md (8), space.sm / space.md (12 / 16) | Nearest tokens (Alaa, 29 Nov) |
| Hidden Button inside | No button | Tooltips can't hold actions (Alaa, 29 Nov) |
| Width 243 | Max width tooltip/maxWidth (240) | New component token → size/240 |
| "Tooltip title" + text (Project workspace, 7 Dec) | hasTitle + title / titleAr: title line above the text | The reference title is a placeholder; we use "KPI Performance" / "Improvement Progress" (flagged). |
| Risk heatmap cell tooltip: '2 severe risks' + list of projects (8 Dec) | hasText, hasList; list slot holds TooltipListItem (dot + label) | Show the items behind a count without leaving the chart |

## Anatomy

1 content — bg.inverse, radius.md, padding space.sm / space.md, max width 240.  2 text — body.md, text.inverse, wraps.  3 beak — 12 × 6 triangle in bg.inverse, centred on the side that faces the trigger.

## Properties

| Figma | Code | Notes |
|---|---|---|
| placement = top \| bottom \| start \| end | placement="top" \| "bottom" \| "start" \| "end" | Side of the trigger. start / end follow dir (start = right in RTL). Flip when there is no room. |
| dir = ltr \| rtl | — (follows page dir) | RTL mirrors start / end and uses font/ar/body/md. |
| text / textAr | children | One prop in code. |
| — | role="tooltip", id | Trigger gets aria-describedby = tooltip id. Show on hover after ~300 ms and on focus; Esc closes. |
| hasTitle · title / titleAr (7 Dec) | title? | Optional heading line, text.inverse; keep it to 2–3 words. Code: part of the tooltip text, not a separate role. |

## Do / Don't

Do: say why and what to do — "Delete unavailable: this element already has an edit in the package. Drop the edit first." The user learns how to unblock it.

Don't: put the only copy of important information in a tooltip, or repeat the visible label. Tooltips are easy to miss and not available on touch without focus.

Don't: add links or buttons. Use a popover-type component (not in V1.0) or a Drawer.
