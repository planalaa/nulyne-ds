---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1658:309","name":"ValueEntryRow · docs","page":"ValueEntryRow","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1658-309"}
covers: [{"set":"ValueEntryRow","id":"1623:52028"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:383ea0501d09df18"
body-hash: "sha256:31e3ed4feed25820"
lint: []
---


## Overview

One editable or read-only value in a panel: label (+ hint) · value, or TextInput sm with a unit addon · "Previous: …" on the end. Budget & Costs rows and KPI parameter rows in the Project workspace.

&lt;ValueEntryRow label hint? mode value unit? previous? /&gt;   Figma: ValueEntryRow (mode=edit | readOnly, hasHint, hasPrevious, dir); label, hint, value, previous + Ar.

## Anatomy

Auto layout, horizontal, gap space.md, padding space.xs: labelBlock (fill), value or input, previousCell (fill, end-aligned). Rows stack inside a Panel.

| Part | Style | Notes |
|---|---|---|
| label + hint | bodyStrong.sm + body.sm text.secondary | Hint joined with " · " ("Actual Spent · spent to date"). |
| value (readOnly) | bodyStrong.md text.primary | Approved, locked values (Estimated Budget). |
| input (edit) | TextInput sm, hasAddonText | Unit or currency in the addon (AED, Hours, Leads); the field holds the number only. |
| previous | body.sm text.secondary | "Previous: AED 241,000" in previousCell (keeps alignment when the value is short); hasPrevious=false hides it. |
| RTL | dir=rtl | Columns mirror; "السابق: 241,000 درهم"; amounts stay Latin. |

## Properties

Figma property → code prop (from the component registry):  
• mode → mode  
• label, hasHint + hint → same  
• value → value + onValueChange  
• (code) currency (the input addon)  
• hasPrevious + previous → previous

## Do / Don't

Only the Responsible edits (mode=edit); other roles see mode=readOnly.

Code: &lt;label for&gt; on the input; the previous value is aria-describedby on the input.
