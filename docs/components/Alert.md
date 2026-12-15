---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"151:11","name":"Alert · docs","page":"Alert","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=151-11"}
covers: [{"set":"Alert","id":"150:120"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:806d30e1ac6f6ad5"
body-hash: "sha256:6eb89729ca5c21e0"
lint: []
---
## Overview

An inline message inside a page, card or form: system status, a warning before acting, or the result of an action that stays visible. Not a toast (no toasts in the reference): it does not float or disappear on its own.

Tones: info · success · warning · error. Each = bg.&lt;tone&gt;Subtle + border.&lt;tone&gt; + icon.&lt;tone&gt; (20). Text body.md text.primary, optional title bodyStrong.md, optional action (small Button on the end: info secondary · success successSubtle · warning warningSubtle · error errorSubtle) and optional dismiss (x, 16).

Rules: one alert per area · choose the tone by meaning · say what happened and what to do next · keep it to one or two sentences · error alerts in forms go above the form and list what to fix · code: role="status" for info / success, role="alert" for warning / error; the dismiss button needs aria-label.

## Changes from the reference

| Area | Reference | NuLyne v1 | Why |
|---|---|---|---|
| Component | not in Insights or the old kit (Strategy has a cyan "Read-only preview" banner) | Alert with 4 tones, built from NuLyne tokens | Needed for status and form errors; Strategy only shows it is needed (Alaa: Insights + old kit are the reference). |
| Toast | none in the reference | not built | Alert covers inline messages (Alaa). |
| Colours | — | bg.&lt;tone&gt;Subtle · border.&lt;tone&gt; · icon.&lt;tone&gt; · text.primary | Same tone tokens as Badge. |

## Anatomy

```jsx
<Alert isDismissible hasAction description="Read-only preview. Open the builder to make changes." hasTitle title="Alert title" tone="info">Alert title</Alert>
```

1  Container: bg.&lt;tone&gt;Subtle, border.&lt;tone&gt; 1px, radius.md, padding space.md / space.sm, gap space.sm  
2  Icon: alert.iconSize 20, icon.&lt;tone&gt; (info · circle-check · triangle-alert · circle-alert)  
3  Title (optional): bodyStrong.md text.primary  
4  Description: body.md text.primary  
5  Action (optional): Button sm on the end side, row centred · info secondary · success successSubtle · warning warningSubtle · error errorSubtle (label contrast ≥ 4.5:1 in Light and Dark)  
6  Dismiss (optional): x 16, icon.subtle

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| tone | tone | info · success · warning · error |
| title / titleAr + hasTitle | title | string |
| description / descriptionAr | children | string |
| hasAction | action | ReactNode (Button sm; variant by tone) |
| isDismissible | onDismiss | fn → shows x |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<Alert hasAction description="3 assessors have not submitted yet. Send a reminder." hasTitle={false} tone="warning">3 assessors have not submitted yet. Send a reminder.</Alert>
```

Say what happened and what the user can do. The action is right there, so they can fix it at once.

### Don't

```jsx
<Alert hasAction={false} description="Warning!" hasTitle={false} tone="warning">Warning!</Alert>
```

Don't write vague alerts like "Warning!". Users can't tell what is wrong or what to do.

### Do

```jsx
<Alert description="The assessment was published." hasAction={false} hasTitle={false} tone="success">The assessment was published.</Alert>
```

Match the tone to the meaning: success for a completed action, error only when something failed.

### Don't

```jsx
<Alert hasAction={false} description="The assessment was published." hasTitle={false} tone="error">The assessment was published.</Alert>
```

Don't use the error tone for good news. Red tells users something went wrong, so they will look for a problem.
