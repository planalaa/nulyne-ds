---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1403:758","name":"ListCard · docs","page":"ListCard","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-758"}
covers: [{"set":"ListCard","id":"1386:1102"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:c9508071303343c9"
body-hash: "sha256:9d3e455219137261"
lint: []
---


## Overview

A titled list of bullets — scope, activities, deliverables or short findings. tone sets the bullet dots (and the tint on the tinted surface).

API: title/titleAr + hasTitle · items (SLOT, BulletItem sm with the same tone) · tone: default | success | error | accent · surface: card | tinted · dir.  
Code: &lt;ListCard title tone surface&gt;{BulletItems}&lt;/ListCard&gt;

## Cases

*Example (ListCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-806).*

*Example (ListCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-821).*

*Example (ListCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-836).*

*Example (ListCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-851).*

*Example (ListCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-866).*

| Part | Style | Notes |
|---|---|---|
| Surface card | bg.surface · border.subtle 1 · radius.md · padding space.md · gap space.sm | Default for lists on white panels |
| Surface tinted | bg.{tone}Subtle (default: bg.surfaceSunken) · 1px border.{tone}Subtle (default: border.subtle; 14 Dec) | Side-by-side groups (Scope) |
| Title | title.xs text.primary | Optional (hasTitle) |
| Items | BulletItem sm · gap space.xs · dot icon.{tone} (default icon.info) | 3–6 items |
| Tones | success = in scope / done · error = out of scope / gap · accent = activities | Meaning is also in the title |

## Composition

Auto layout, vertical; width follows the parent (FILL). In a row of ListCards set height FILL so they line up. RTL: title and bullets align right, dots on the right.

A11y: title is a heading for a &lt;ul&gt;; colour is never the only signal — the title names the group.

## Rules

Use for read-only lists. For editable lists use the form fields (Textarea / TableField).

GapCard layout=compact stays for GAP / RECOMMENDATION pairs under KPI tiles.

Added 1 Dec 2026 (G11).
