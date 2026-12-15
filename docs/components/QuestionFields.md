---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"477:2","name":"QuestionFields · docs","page":"QuestionFields","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=477-2"}
covers: [{"set":"QuestionFields","id":"475:117"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:8dfee438d9e822b6"
body-hash: "sha256:8bf5209d673ac7d0"
lint: []
---
## Overview

QuestionFields: the fields that define one question. Used in the Add / Edit Question modal (Pillar builder) only. Inline question editing in the Assessment Builder uses different fields (Question Details in NodeEditor).

When to use: anywhere a question is created or edited.

When not to use: answering a question (respondent side) — that is the assessment runner, not the builder.

Rules: Question Text and Answer Type are required. Help Text is optional (hasHelpText). Evidence Settings (hasEvidence): two rows, as in Insights: a Checkbox on the start side shows the evidence field to respondents; “Required” + a Toggle on the end side makes it mandatory. The Toggle and its label are disabled while the Checkbox is off. Width fills the container (720 in Modal md).

Code: &lt;QuestionFields value onChange /&gt; renders a &lt;fieldset&gt; per group; “Evidence Settings” is the &lt;legend&gt;. Required fields use aria-required.

## Changes from the reference

| Insights | V1.0 | Why |
|---|---|---|
| Labels 12 px in #141414 / #212B37 | TextInput / Textarea / Select labels (body.md text.primary) | One label style |
| Question text box 52 tall | Textarea (min 80); a shorter Textarea size is open | Standard control height |
| Labels: Question Text 12 Regular, Help Text / Evidence Settings 12 Medium | Field labels body.md; group legend bodyStrong.md | One label size; legend keeps Insights’ Medium weight |

## Anatomy

1  questionText: Textarea, required (questions can wrap)  
2  helpText: Textarea (hasHelpText)  
3  answerType: Select lg, required  
4  evidence (hasEvidence): “Evidence Settings” bodyStrong.md text.primary · gap space.sm · rows (gap space.md), each space-between: Checkbox + label (showAttachment / showText) on the start, “Required” body.md + Toggle (attachmentRequired / textRequired) on the end, gap space.xs  
Gap between fields space.md

## Properties

| Property | Values | Default | Notes |
|---|---|---|---|
| dir | ltr \| rtl | ltr |  |
| hasHelpText | boolean | true |  |
| hasEvidence | boolean | true |  |
| questionText, helpText, answerType | exposed inputs |  | Set label / value / state per use |
| showAttachment, attachmentRequired, showText, textRequired | exposed Checkbox / Toggle | on / off |  |

## Do / Don't

### Do

Use QuestionFields in the question modal; use the Question Details fields when editing inline.

### Don't

Rebuild question fields by hand in a screen; they drift.
