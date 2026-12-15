---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1270:44973","name":"TipCard · docs","page":"TipCard","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1270-44973"}
covers: [{"set":"TipCard","id":"1265:418"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:486559cfaa5b509d"
body-hash: "sha256:446673420f382bf3"
lint: []
---


## Overview

A short piece of advice in a side panel. It sits at the bottom of a context panel (Create New Strategy steps) and never blocks the task.

API: title, titleAr, description, descriptionAr, icon (instance swap, default lightbulb), dir ltr | rtl.  
Code: &lt;TipCard title description icon /&gt;

## Cases

```jsx
<TipCard description="Continuing your draft saves time and preserves your previous planning work." icon={Lightbulb} title="Helpful Tip">Helpful Tip</TipCard>
<TipCard icon={Lightbulb} description="Continuing your draft saves time and preserves your previous planning work." title="Helpful Tip">نصيحة</TipCard>
```

| Part | Style | Notes |
|---|---|---|
| Box | bg.surface · border.subtle 1 · radius.md · padding space.md · gap space.xs | Width follows the parent (FILL) |
| icon + title | icon 16 icon.warning · title label.md text.primary · gap space.xs | Default “Helpful Tip” / “نصيحة” |
| description | body.xs text.secondary | One or two sentences |

## Composition

Auto layout, vertical. Header row = icon + title (RTL: icon at the start, on the right). Description fills the width and wraps.

A11y: plain text in an &lt;aside&gt;; the icon is decorative (aria-hidden). Contrast: text.secondary on bg.surface meets AA for body.xs.

## Rules

One TipCard per panel, pinned to the bottom of the context panel (spacer above it).

Don’t use it for system status or validation (use Alert) or for actions (use SettingsLinkCard).

Keep the text short: no links or buttons inside. Added 30 Nov (Alaa, option A) for Create New Strategy.
