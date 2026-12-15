---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"992:176","name":"FormulaBuilder · docs","page":"Formula builder","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=992-176"}
covers: [{"set":"FormulaBuilder","id":"907:105"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:6727cfdf6c2f63e0"
body-hash: "sha256:e246d1018cc9e1ec"
lint: []
---
## Overview

FormulaBuilder: builds a KPI formula from tokens. An expression box (parameters, operators, brackets, numbers), a toolbar to insert tokens and check the formula, a plain-text preview and a validation Alert. mode=readOnly shows the saved formula without the toolbar.

When to use: defining or showing a calculated value: Create KPI (Strategy 703:27194), KPI details (703:27499), any computed KPI parameter.

When not to use: a single number or percentage (TextInput / TableCell input), a fixed list of options (Select), free text notes (Textarea).

Rules: users add tokens with the toolbar or by typing; parameters must exist in the Parameters table below. Validate before saving: Save stays disabled until the formula is valid. Show the preview in plain text. One formula per KPI. The expression is always LTR, also in Arabic pages.

Code: &lt;FormulaBuilder mode value parameters onChange onValidate onPreview&gt;. Expression wrapper dir="ltr" inside RTL pages. Validation result in an Alert announced with aria-live="polite". Tokens are a list (role="list"); each token can be removed with Backspace / Delete (to agree with Ahmed / Hani).  
RTL: number and formulaText keep the English styles, because formulas are codes (F3).

## Changes from the reference

| Area | Strategy reference | NuLyne v1 | Why |
|---|---|---|---|
| Expression box | Bordered box with chips: yellow operators, blue parameters, number as text, caret | Box bg.surface, border.focus while editing, radius.md, padding space.sm / space.md; tokens = Badge subtle warning (operator, bracket) and Badge subtle info (parameter), gap space.xs | Same chips, built from DS Badge and tokens |
| Toolbar | Add Parameter · Add Operator · Add Function on the start; Validate Formula · Preview Result on the end | Same order, Button outline sm; icons plus, check, eye | DS buttons; groups split with space-between |
| Preview | “PREVIEW FORMULA” uppercase label in a grey box | Label body.xs text.secondary (no uppercase), formula body.md, bg.surfaceSunken, radius.md | No uppercase labels (25 Nov decision) |
| Validation | Green bordered line with a check | Alert tone success (hasValidation); tone error lists what is wrong | DS Alert, works for errors too |
| Read-only | KPI details shows the formula without editing (703:27499) | mode=readOnly: expression + preview + validation, no toolbar, no focus border | One component for create and details |

## Anatomy

*Example (FormulaBuilder): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=992-244).*

1  expression (slot): bg.surface, 1px border.focus while editing (border.default otherwise), radius.md, padding space.sm / space.md, gap space.xs; tokens Badge subtle (warning = operator / bracket, info = parameter), numbers body.md text   2  toolbar: insert actions on the start, check actions on the end, Button outline sm, gap space.sm   3  preview (hasPreview): previewLabel body.xs text.secondary + formula body.md text.primary on bg.surfaceSunken, radius.md   4  validation (hasValidation): Alert success / error   Stack gap space.md

## Properties

| Figma | Code | Values |
|---|---|---|
| mode (variant) | mode | edit · readOnly |
| dir (variant) | dir (from locale) | ltr · rtl (expression stays LTR) |
| expression (slot) | value (tokens) | parameter Badge info · operator / bracket Badge warning · number text |
| formula | — (built from value) | preview text, e.g. “(Revenue − Cost) / Revenue × 100” |
| previewLabel / previewLabelAr | — | “Preview formula” |
| hasPreview | showPreview | true |
| hasValidation | validation | Alert success · error |

## Do / Don't

### Do

*Example (FormulaBuilder): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=992-310).*

Build the formula from tokens, show the plain-text preview and validate it before Save is enabled.

### Don't

*Example (FormulaBuilder): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=992-314).*

Don’t hide the preview and validation while editing: users can’t tell whether the formula works. Don’t mirror the expression in Arabic pages; formulas read left to right.
