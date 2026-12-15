---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"155:26","name":"File upload · docs","page":"File upload","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=155-26"}
covers: [{"set":"FileItem","id":"154:98","section":"FileItem · covered here"},{"set":"FileUpload","id":"154:41","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:c06d108143aad30b"
body-hash: "sha256:2d5cf9c2e907528d"
lint: []
---
## Overview

FileUpload · FileItem

Lets users attach files, e.g. evidence for an assessment answer. Rebuilt from the Insights question wizard: a dashed dropzone ("Drop files here to upload" + allowed types) and an "Attached Files (n)" list.

FileUpload: dashed 2px border.subtle, radius.sm, upload icon 24, title bodyStrong.md, hint body.xs text.secondary; states default · dragOver · error. FileItem: one file row with name, size / progress / error and an action (delete · cancel · retry).

Rules: say the allowed types and limits in the hint · the whole zone opens the file picker (also by keyboard) · show each file with its size; show progress while uploading · errors say what to change ("This file type is not supported. Use PDF…") · when empty, show "No files attached" (body.md text.secondary) · code: a real &lt;input type="file"&gt; inside a labelled button.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Dropzone border | 2px dashed 6 / 4, #ECF3FB, radius 5 | borderWidth.strong dashed 6 / 4, border.subtle, radius.sm | #ECF3FB was merged into border.subtle; nearest radius token. |
| Padding / gap | 20 / 59, gap 12 | space.lg / space.2xl, gap space.sm | Spacing tokens. |
| Icon | upload 26 | fileUpload.iconSize 24, icon.subtle | Icon size token. |
| Text | title 14 Medium #212B37 · hint 12 #6B7280 | bodyStrong.md text.primary · body.xs text.secondary | Tokens; hint passes AA. |
| States | default only | dragOver (border.info + bg.infoSubtle) · error | Needed for drag feedback and validation. |
| File rows | "Attached Files (0) · No files attached" text only | FileItem: uploaded · uploading · error | Insights shows no file row design; built from tokens. |

## Anatomy

Evidence (Optional)

```jsx
<FileUpload hint="PDF, PNG, JPG, DOCX — up to 10 files" title="Drop files here to upload">Drop files here to upload</FileUpload>
```

Attached Files (2)

```jsx
<FileItem fileName="evidence-policy-2026.pdf">evidence-policy-2026.pdf</FileItem>
<FileItem fileName="evidence-policy-2026.pdf">evidence-policy-2026.pdf</FileItem>
```

1  Label: bodyStrong.md ("Evidence (Optional)")  
2  Dropzone: dashed border.subtle 2px, radius.sm, padding space.2xl / space.lg  
3  Upload icon 24 icon.subtle · title bodyStrong.md · hint body.xs text.secondary  
4  List title: "Attached Files (n)" bodyStrong.md  
5  FileItem: icon 20 · name body.md · meta body.xs · action icon 16 (trash-2 · x · refresh-cw)

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| FileUpload · state | — (drag from the browser), error | default · dragOver · error |
| FileUpload · title / hint (+Ar) | label, accept, maxFiles, maxSize | string → hint text |
| FileItem · state | file.status | uploaded · uploading · error |
| FileItem · fileName | file.name (+ size, progress) | string |
| all · dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<FileUpload hint="PDF, PNG, JPG, DOCX — up to 10 files" title="Drop files here to upload">Drop files here to upload</FileUpload>
```

Say what went wrong and what is allowed: "Use PDF, PNG, JPG or DOCX". Users can fix it on the next try.

### Don't

```jsx
<FileUpload hint="PDF, PNG, JPG, DOCX — up to 10 files" title="Drop files here to upload">Drop files here to upload</FileUpload>
```

Don't show a generic "Upload error". Users don't know if the file was too big, the wrong type, or the network failed.

## FileItem

FileItem: covered by this container (it has no docs container of its own). One attached file under a FileUpload (Insights "Attached Files"). bg.surface, border.subtle, radius.md, padding space.md / space.sm. Icon fileItem.iconSize 20; name body.md; meta body.xs text.secondary (size, progress or…  
Code: &lt;FileItem fileName status meta progress onAction /&gt;
