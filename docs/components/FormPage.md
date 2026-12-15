---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"642:302","name":"FormPage · docs","page":"FormPage","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=642-302"}
covers: [{"set":"FormPage","id":"639:436"},{"set":"FormSection","id":"638:253","section":"FormSection · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:552beb95b2347947"
body-hash: "sha256:fc2eb3188914d11b"
lint: []
---
## Overview

FormPage · FormSection

FormPage: a full-page form. FormSection: one titled group of fields inside it.

When to use: settings pages (Settings · My Profile) and setup forms (assessment launch: Assessment Information). Builders use BuilderTemplate; short forms in a dialog use ModalForm.

Rules: FormPage = PageHeader + sections slot (FormSection instances, gap space.lg) + FormFooter (hasFooter; off for Settings, where each action is in place). FormSection = Panel comfortable; fields stack with space.md; columns=2 rows place two fields side by side (Start / End Date, gap space.lg). A label + action row (Password → Change password) sits inside the section, label on the start, action on the end.

Code: &lt;FormPage title description footer={…}&gt;&lt;FormSection title columns={1 | 2}&gt;{fields}&lt;/FormSection&gt;&lt;/FormPage&gt;

## Changes from the reference

| Insights | NuLyne | Why |
|---|---|---|
| Section titles 16 Medium on a 12px-radius panel | Panel title bodyStrong.lg, radius.md (8) | Same as every Panel |
| Labels 12 Medium | label.lg (Medium 14) | Decided 22 Nov |
| Launch form section is “Assessment Information” on one screen and “Execution Information” on others | Docs use “Assessment Information” (951-61607) | Insights inconsistency |
| Settings has no footer | hasFooter = false | As Insights |

## Anatomy

FormPage  
1  pageHeader: PageHeader (title, description)  
2  sections (slot): FormSection instances, gap space.lg  
3  formFooter: FormFooter (Cancel + primary), hasFooter  
  
FormSection  
1  panel: Panel comfortable, title (bodyStrong.lg)  
2  fields: TextInput / Textarea / Select lg, gap space.md  
3  fieldRow (columns=2): two fields, gap space.lg  
4  label + action row: label.lg on the start, Button outline md on the end

## Properties

| Property | Type | Values / notes |
|---|---|---|
| FormSection · columns | variant | 1 (stacked fields + label/action row) · 2 (Goal + Start / End Date row) |
| FormSection · dir | variant | ltr · rtl |
| FormSection · panel | nested (exposed) | Panel: title, description; fields live in its content slot |
| FormPage · hasFooter | boolean | true |
| FormPage · sections | slot | FormSection instances |
| FormPage · pageHeader, formFooter | nested (exposed) | title, description, button labels |
| FormPage · dir | variant | ltr · rtl |

## Do / Don't

### Do

Group related fields in one FormSection with a clear title; use two columns only for paired fields (dates, from / to).

### Don't

Put two unrelated fields side by side to save space, or add a footer to a page whose actions apply in place.

## FormSection

FormSection: covered by this container (it has no docs container of its own). FormSection: one titled group of fields in a form page (Panel comfortable). columns=1 stacks fields; columns=2 adds side-by-side rows (e.g. Start / End Date).  
Code: &lt;FormSection columns title number description /&gt;
