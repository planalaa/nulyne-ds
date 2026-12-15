---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1164:44949","name":"FeedbackNote · docs","page":"FeedbackNote","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1164-44949"}
covers: [{"set":"FeedbackNote","id":"1158:35"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:327b4361106aa32c"
body-hash: "sha256:652b11e10f21d7d1"
lint: []
---


## Overview

Reviewer feedback on one change in a Change Package, with the editor’s response inside it. From Strategy 5660:5713 (Alaa, 29 Nov: option B). Used in the ChangePackageTemplate detail panel.

API: title, status (exposed Badge, hasStatus), message, meta, hasResponse, responseTitle, responseText (+Ar) × dir.  
Code: &lt;FeedbackNote title message meta status response={{ title, text }} /&gt;

## Cases

| Part | Style | Notes |
|---|---|---|
| Box | bg.warningSubtle · radius.md · padding space.md · gap space.xs | One per reviewer request |
| title | bodyStrong.md · text.warning (4.51:1 on the fill) | e.g. “Reviewer requested a correction” |
| status | Badge subtle: warning “Needs response” · success “Response recorded” · neutral “Dropped” | hasStatus |
| message / meta | body.md text.primary / body.xs text.secondary | meta = name · office · round |
| response | bg.successSubtle · radius.sm · padding space.sm; title bodyStrong.md text.success (4.57:1), text body.md | hasResponse; the editor’s answer |

## Composition

Auto layout, vertical. Header row: title + status Badge, space-between. Response is a nested box. RTL: header mirrors, text right-aligned.

A11y: wrap in &lt;section aria-labelledby=title&gt;; the status Badge text is part of the reading order. Colour is never the only signal (title text + badge label).

## Rules

One FeedbackNote per reviewer request; the newest round first.

Don’t use it for system messages (use Alert) or for comment threads (use ActivityItem).

Version boxes next to it use FactCard tone: Published neutral · Submitted warning · Proposal success.
