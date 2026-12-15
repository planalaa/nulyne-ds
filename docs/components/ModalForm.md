---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"524:405","name":"ModalForm · docs","page":"ModalForm","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=524-405"}
covers: [{"set":"ModalForm","id":"523:2068"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:dea7b6eaebb87e6f"
body-hash: "sha256:b18ba3ff7e37d60b"
lint: []
---
## Overview

ModalForm: a short form in a Modal md (784): add or edit one item without leaving the builder.

When to use: Add / Edit Dimension and Sub-Dimension (form=item), Add / Edit Question (form=question, QuestionFields), Create New Pillar from the Assessment Builder (form=createPillar); Change Password from Settings › My Profile (form=changePassword).  
Create New Strategy steps (30 Nov): createStrategy (step 1, rebuilt as split modal; footer Cancel · Continue) · createStrategyDraftExists · createStrategySelectWorkshop · createStrategyNoWorkshop · createStrategyGenerating · createStrategyConfiguration · createStrategyConfigurationAligned · createStrategyConfigurationPrograms. Modal xl split layout (main panel content padding modal/splitContent/paddingBlock 80 · paddingInline 40, + 317 context panel with DetailItem-style items and TipCard at the bottom), height 800 (generating and configuration steps at their full height), footer Cancel · Back · Continue inside the main panel.

When not to use: long forms or forms with sections (FormPage), inline editing of the selected item (NodeEditor), confirmations (ConfirmDialog).

Rules: title says the task (“Add Dimension”, “Edit Question”); the primary button says the result (“Save”, “Save Question”, “Create Pillar”). Footer as Insights (19 Nov): actions on the end, Cancel = Button ghost, primary = Button primary, both md and hugging their labels. Fields fill the body; required fields marked *. Edit = same form with values filled.

Code: &lt;Modal size="md" title onClose footer={&lt;&gt;&lt;Button variant="ghost"&gt;Cancel&lt;/Button&gt;&lt;Button type="submit"&gt;Save&lt;/Button&gt;&lt;/&gt;}&gt;&lt;form&gt;…&lt;/form&gt;&lt;/Modal&gt;. role="dialog", aria-modal, focus on the first field, Esc and Cancel close without saving, Enter submits; errors show on the fields.

## Changes from the reference

| Insights | V1.0 | Why |
|---|---|---|
| Close shown as a chevron layer in some files | Modal close (×), IconButton ghost | One close control |
| Cancel as a filled navy button in some screens | Button ghost | Matches the shown Insights modals; one primary action |
| “Structure Type *” heading + “Pillar Type” label on one select | One required label “Structure Type” | One label per field |
| Inputs 12 px, #D9D9D9 border | DS inputs (14 px, border.strong) | Decided earlier (contrast) |

## Anatomy

1  modal: Modal md (exposed): header title.lg + close ×, divider  
2  body slot: fields, gap from Modal (space.md)  
   form=item: Name* (TextInput lg) · Description (Textarea)  
   form=question: QuestionFields  
   form=createPillar: Pillar Name* · Description · Structure Type* (Select lg)  
3  footer: divider, Cancel (ghost) + primary on the end side (start side in RTL), gap space.sm  
   form=changePassword: Old Password*, New Password*, Confirm New Password* (TextInput lg, type password in code); footer Cancel + Submit (Insights 951-72458).

## Properties

| Property | Values | Default | Notes |
|---|---|---|---|
| form | item \| question \| createPillar \| changePassword \| createList \| createContact \| createScoreScaleRange \| createScoreScaleFixed \| createLevelScale \| createStrategyDraftExists \| createStrategySelectWorkshop \| createStrategyNoWorkshop \| createStrategyGenerating \| createStrategyConfiguration \| createStrategyConfigurationAligned \| createStrategyConfigurationPrograms | item | Field set |
| dir | ltr \| rtl | ltr |  |
| modal | exposed Modal | size md | Set title, hasSecondaryAction, primary label |
| body | Modal body slot | per form | Swap fields for other short forms |

## Do / Don't

### Do

Keep modal forms short: one item, up to about five fields.

### Don't

Open a modal from a modal, or put a multi-step flow in a modal. Exception: Create New Strategy is a guided flow in one Modal xl (as in the Strategy reference); each step is its own form and Back returns to the previous step.
