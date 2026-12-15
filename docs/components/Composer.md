---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1658:612","name":"Composer · docs","page":"Composer","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1658-612"}
covers: [{"set":"Composer","id":"1623:52085"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:bf57bf50a7ccd0bf"
body-hash: "sha256:5338c0b070cdff15"
lint: []
---


## Overview

Post an update or a comment: label, one-line input, primary button and a note under it, on bg.infoSubtle. KPI regular updates (KpiCard, KPI History dialog) and project comments.

&lt;Composer label? placeholder action note? onSubmit /&gt;   Figma: Composer (hasLabel, hasNote, dir); label, note + Ar; input and action are exposed instances.

## Anatomy

Auto layout, vertical: label, row (input fill + action), note.

| Part | Style | Notes |
|---|---|---|
| label | label.md text.primary | "Regular KPI update"; hasLabel=false hides it. |
| input | TextInput md | Placeholder "Post a regular update for this KPI…" / "Write a project comment…". |
| action | Button primary md | "Post KPI update" / "Post comment"; disabled while the input is empty. |
| note | body.xs text.secondary | Who is notified ("Update post · All RACI notified."). |
| surface | bg.infoSubtle · radius.md · padding space.md · gap space.xs | Same in both places. |

## Properties

Figma property → code prop (from the component registry):  
• hasLabel + label → label  
• hasNote + note → note  
• (code) placeholder, value, onValueChange, submitLabel, onPost (a form; Enter posts)

## Do / Don't

The reference labels the comments composer "Regular KPI update" (copied from the KPI composer); kept as the reference and flagged.

Code: a &lt;form&gt;; Enter submits; the note is aria-describedby on the input.
