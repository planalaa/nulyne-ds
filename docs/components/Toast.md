---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1606:186","name":"Toast · docs","page":"Alert","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1606-186"}
covers: [{"set":"Toast","id":"1502:776"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:65da136f05dc6a98"
body-hash: "sha256:986160ba0b256188"
lint: []
---


## Overview

Short, temporary feedback after an action (saved, published, failed). Bottom of the page, start side; disappears by itself except for errors and progress. From Strategy Analysis (S15, reference 6949:38884, 6949:45290, 6949:44309).

&lt;Toast tone="default" | "progress" | "error" message action? onDismiss? /&gt;   Figma: Toast tone × dir; message / messageAr, hasAction + action / actionAr, hasDismiss

## Cases

```jsx
<Toast hasAction={false} hasDismiss={false} message="Analysis saved." tone="neutral">Analysis saved.</Toast>
<Toast hasDismiss={false} hasAction={false} message="Preparing your PDF…" tone="progress">Preparing your PDF…</Toast>
<Toast action="Show coverage" message="Analysis saved." hasDismiss hasAction tone="error">حاول مرة أخرى</Toast>
```

| Part | Style | Notes |
|---|---|---|
| tone | default \| progress \| error | default: confirmation. progress: long task running (loader icon), stays until done. error: stays until dismissed; offer Retry. |
| message / messageAr | text | One sentence, past tense for done actions ("Edition published."). No full stop on fragments. |
| hasAction / action | boolean / text | One link-style action only (Undo, Retry, View). Never two. |
| hasDismiss | boolean | Close icon button. Always on for error. |
| Timing | — | default: 5 s. progress: until finished, then replaced by a default toast. error: no auto-close. |

## Composition

bg.inverse surface, radius.md, shadow elevation/3; icon + message + action + dismiss in one row (gap space.sm, padding space.sm/space.md). Max width 480. Stacks upward with space.sm when several appear.

role="status" (aria-live polite) for default and progress; role="alert" for error. Focus is not moved. Action and dismiss are real buttons and reachable by keyboard. Pause auto-close while hovered or focused.

## Rules

Use a toast only for the result of the user's own action. Page-level problems use Alert.

Per-message rules for Strategy Analysis are in the scan doc (S15): publish, generate, regenerate, discard, save view, export.

RTL: start side is the right; message text uses font/ar/*.
