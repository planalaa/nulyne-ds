---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"719:878","name":"AuthLayout · docs","page":"AuthLayout","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=719-878"}
covers: [{"set":"AuthLayout","id":"719:52"},{"set":"AuthHero","id":"719:19","section":"AuthHero · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:05e2bad8a95ebb10"
body-hash: "sha256:5ff6a716ec78ab57"
lint: []
---
## Overview

AuthLayout · AuthHero

AuthLayout = page shell for sign-in and password pages (no AppShell, no sidebar). 1728 × 866 reference: bg.page; form slot on the start (content 420 wide, centred horizontally, top at authLayout/formOffsetTop = 200); AuthHero on the end (822 wide, 20 margin top / bottom / end, radius.lg); logo absolute top-start (60 / 56). RTL mirrors. Below desktop the hero hides and the form centres.

Code: &lt;AuthLayout hero={&lt;AuthHero tone="brand" headline description visual={…} /&gt;}&gt;{form}&lt;/AuthLayout&gt;. A11y: &lt;main&gt; holds the form; the hero is decorative for screen readers except the headline (aria-hidden on the visual).

## Properties

AuthLayout · form (slot) → children, rendered in &lt;main&gt; · dir → follows the page dir (Figma only) · AuthHero (exposed) → hero  
AuthHero · tone → tone (brand · secondary) · headline / headlineAr → headline · description / descriptionAr + hasDescription → description (optional) · visual (slot) → visual · dir → follows the page dir

## AuthHero

AuthHero = brand panel. tone brand: bg.brand + text.inverse (Sign in). tone secondary: bg.primary + text.onPrimary (Forgot Password; white on #0081A1 = 4.77:1). visual slot for a product preview built from our components; headline heading.md, description body.md (hasDescription), centred; padding space.2xl / space.3xl, gap space.lg. No slide indicator (23 Nov). Background layers (bg/pattern, bg/glow, bg/grid) reproduce the Insights panel.
