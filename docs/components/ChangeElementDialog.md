---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1106:27853","name":"ChangeElementDialog · docs","page":"ChangeElementDialog","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1106-27853"}
covers: [{"set":"ChangeElementDialog","id":"1138:38968"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:d3e532d3ff75ae62"
body-hash: "sha256:07b3a231bb4a0e8a"
lint: []
---


## Overview

One dialog to add, edit, revise or view a strategy element inside a Change Package. All 8 elements and the 2 sub-dialogs from Strategy (5653:42015) are covered (Alaa, 29 Nov: option A). Copy follows the reference.

API: element = aspiration | mission | pillar | goal | initiative | project | enabler | value · mode = add | edit | revise | published (no published for aspiration and mission) · form = default | manualScore (value) | ownerFields (enabler) · dir. Modal md for aspiration, mission, value; lg for the rest.  
Code: &lt;ChangeElementDialog element mode labels published size /&gt;

## Anatomy

Modal → body slot. Pillar, goal, initiative, project, enabler = their RecordForm sections (FormSection × n, incl. Goal section 5 Enablers). Aspiration = Textarea + helper; mission = TextInput; value = TextInput, Textarea, Achievement Score (Tabs segmented: From Platform A assessment / Manual entry + fields). Status = Select disabled “Draft”. Change fields: Textarea + ActivityItem.

Goal Type fills the row (Alaa, 29 Nov). In the lg dialog the KPI tables shrink their fixed columns and the Definition wraps; in code columns should shrink with the container.

## Properties

| mode | What is in the body | Strategy reference |
|---|---|---|
| add | Element fields + Status · system-managed (pillar always; goal, initiative, project in add) + Reason for this change* · Cancel / Save to package | Add · … 5653:42016 – 44026 |
| edit | Element fields (filled) + Reason for this change* · Cancel / Save to package | Edit · … 5653:44077 – 46205 |
| revise | Element fields + Reason for this change* + Reviewer’s request (ActivityItem) + How did you address the feedback?* · Cancel / Save revision & response | Revise & respond · … 5653:49423 – 51564 |
| published | Alert info “Published in v2.1 · Read-only” + the form · Close only | Published details · … 5653:47207 – 49374 |
| form=manualScore | Value with Achievement Score on Manual entry: Score + Level | 5653:51742 · 5653:52007 |
| form=ownerFields | Enabler with Primary Owner / Co-Owner / Department / Reporting Line fields instead of the owner table | 5653:51796 · 5653:52061 |

## Do / Don't

Reason for this change is required in add, edit and revise. How did you address the feedback? is required in revise only. Reason fields are Textareas (reference uses a single-line input).

Published follows the reference (same form, Close only) plus an info Alert saying it is read-only. Open: show it as read-only DetailSections instead?

Saving adds or updates one change card in the package (ChangePackageTemplate list).
