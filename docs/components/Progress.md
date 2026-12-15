---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"137:3","name":"Progress · docs","page":"Progress","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=137-3"}
covers: [{"set":"ProgressSummary","id":"244:193","section":"ProgressSummary · covered here"},{"set":"CircularProgress","id":"135:917","section":"CircularProgress · covered here"},{"set":"SegmentedProgress","id":"135:679","section":"SegmentedProgress · covered here"},{"set":"ProgressBar","id":"135:333","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:e1b170ca5a895f9d"
body-hash: "sha256:61f20450795120b5"
lint: []
---
## Overview

ProgressBar · SegmentedProgress · CircularProgress

Show how far a task, assessment or target has got. Rebuilt from the old kit Progress page (bar, segmented "Ratio", circular) and checked against Insights (bars, e.g. "Total Percentage") and Strategy (thin bars in widgets).

ProgressBar: track bg.progressTrack, fill bg.progress (Insights), radius.full; size md 12 (old kit / Insights) or sm 6 (Strategy); optional "x%" label (body.md) on the end side. SegmentedProgress: 10 equal steps with a "Progress:" header. CircularProgress: ring, sm 48 / lg 80, value or count in the centre.

Tones: default · success · warning · error (bg.progress / bg.progressSuccess / bg.progressWarning / bg.progressError). Pick the tone by meaning: success when complete or on target, warning when at risk, error when failing or over budget.

Rules: always show the value as text (the fill is only 1.6:1 against the track) · one size per list · RTL fills from the right · code: role="progressbar" with aria-valuenow / aria-valuemin / aria-valuemax and an aria-label.

## Changes from the reference

| Area | Reference | NuLyne v1 | Why |
|---|---|---|---|
| Track | #E6E6E6 (old kit / Insights) · #E8F0F5, #E5E7EB (Strategy) | bg.progressTrack, now #E6E6E6 (was #D9D9D9) | As Insights (Alaa). |
| Fill | #4DB7D8 (old kit / Insights) · #069ABD (Strategy) · #15A3C7 (circular) | bg.progress #4DB7D8 everywhere | Match Insights (Alaa); one fill token. |
| Height | 12 (old kit / Insights) · 6–7 (Strategy) | size md 12 · sm 6 | Both kept as sizes. |
| Label | "x%" 14 Regular #212B37, gap 6 | body.md text.primary, gap space.xs 8 | Nearest spacing token. |
| Values | old kit 0–100 in 10% steps (11 variants) | 0 / 25 / 50 / 75 / 100 in Figma; any % in code | Fewer variants; the fill scales. |
| Tones | cyan; green in Insights ("Total Percentage") | default · success (#22C55E, Insights) · warning · error | warning / error added (Alaa). |
| Segmented header | "Progress:" #A0A4B0 · value #15A3C7, 12 Medium | text.secondary · text.link, bodyStrong.xs | WCAG AA (2.4 → 5.7 and 2.9 → 4.5). |
| Circular | 80, track #E4E4E4, fill #15A3C7, "0/5" 22 Medium; Insights mobile 48 | lg 80 · sm 48, tokens as the bar, label title.lg / bodyStrong.xs | Same tokens as the bar; nearest text styles. |
| Arabic / RTL | — | bar and segments fill from the right, Latin digits and % | Added for Arabic support. |
| Progress summary | panel radius 12, padding 24, title 20 SemiBold, description 14 #808080, "50%" 24 SemiBold #15A3C7 + "Complete" 12 | ProgressSummary: radius.md, padding / gap space.lg, title.lg, body.md text.secondary, heading.sm text.link + body.xs, ProgressBar md | Tokens; #808080 fails AA (Insights 951-65108). |
| ProgressBar · value steps | Bars show exact completion lengths | value variants every 10% (0–100), was 0 / 25 / 50 / 75 / 100 (1 Dec) | Tokens; #808080 fails AA (Insights 951-65108). |
| SegmentedProgress · 8 Dec | Campus maturity cards: 5 level steps, green for the target | count=5\|10 (5 steps: 6 high, gap space.2xs, radius.full; values 0–100 by 20) and tone=neutral\|success (success = bg.progressSuccess). count=10 unchanged | Level steps in MaturityStateCard |

## Anatomy

```jsx
<ProgressBar hasLabel size="md" tone="neutral" value="50">50%</ProgressBar>
<SegmentedProgress hasHeader count="10" value="50" tone="neutral">Progress:</SegmentedProgress>
<CircularProgress hasLabel size="lg" tone="neutral" value="75">75%</CircularProgress>
```

ProgressBar  
1  Track: bg.progressTrack, height progressBar.height.md 12 / sm 6, radius.full  
2  Fill: bg.progress (or a tone), radius.full, width = value %  
3  Label: "x%" body.md text.primary, gap space.xs (hasLabel)  
  
SegmentedProgress  
4  Header: "Progress:" bodyStrong.xs text.secondary + value text.link  
5  10 segments: done bg.progress, remaining bg.progressTrack, segmentedProgress.height 10  
  
CircularProgress  
6  Ring: track + fill arc from 12 o'clock, clockwise; circularProgress.size sm 48 / lg 80  
7  Centre label: value or count (lg title.lg, sm bodyStrong.xs)

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| ProgressBar · size | size | md · sm |
| ProgressBar · tone | tone | default · success · warning · error |
| ProgressBar · value | value (0–100) | 0 · 25 · 50 · 75 · 100 in Figma |
| ProgressBar · hasLabel | showValue | boolean |
| SegmentedProgress · value / hasHeader | value (rounded to 10), label | 0–100 · boolean |
| CircularProgress · size / tone / value / hasLabel | size, tone, value, label | sm · lg · tones · 0–100 |
| all · dir | — (follows page dir) | ltr · rtl (bar, segmented) |
| — | aria-label, aria-valuenow / min / max | role="progressbar" |
| SegmentedProgress count / tone | count: 10 \| 5 · tone: default \| success | Code: steps={5}, tone="success"; value maps to filled steps (value / (100 / steps)) |

## Do / Don't

### Do

```jsx
<ProgressBar hasLabel size="md" tone="neutral" value="50">50%</ProgressBar>
```

Show the value next to the bar. The fill is only 1.6:1 against the track, so the number is what everyone can read.

### Don't

```jsx
<ProgressBar hasLabel={false} size="md" tone="neutral" value="50" />
```

Don't rely on the bar alone. Users with low vision can't judge the fill, and screen readers need the value.

### Do

```jsx
<ProgressBar hasLabel size="md" tone="success" value="100">100%</ProgressBar>
```

Use success when the target is met, warning when at risk, error when failing. The colour adds meaning to the number.

### Don't

```jsx
<ProgressBar hasLabel size="md" tone="error" value="50">50%</ProgressBar>
```

Don't use a status tone for normal progress. A red bar at 50% reads as a problem when nothing is wrong.

## ProgressSummary

A progress panel for a whole task, e.g. answering an assessment (Insights Take Assessment, 951-65108). Title.lg + description on the start, the percentage (heading.sm text.link) with "Complete" on the end, ProgressBar md below; bg.surface, radius.md, padding space.lg. Rules: one per page, at the top of the task · the percentage and the bar show the same value · update it as the user saves answers. Code: role="progressbar" with aria-valuenow and aria-valuetext ("50% complete").

Light

```jsx
<ProgressSummary hasDescription hasAction valueLabel="Complete" value="50%" description="Select a pillar to assess or continue where you left off" title="Assessment Name" layout="summary">Assessment Name</ProgressSummary>
```

Dark

```jsx
<ProgressSummary hasDescription hasAction valueLabel="Complete" value="50%" description="Select a pillar to assess or continue where you left off" title="Assessment Name" layout="summary">Assessment Name</ProgressSummary>
```

RTL

```jsx
<ProgressSummary value="50%" description="Select a pillar to assess or continue where you left off" title="Assessment Name" hasDescription valueLabel="Complete" hasAction layout="summary">50%</ProgressSummary>
```

## CircularProgress

CircularProgress: covered by this container (it has no docs container of its own). Circular progress (old kit Circular Progress; Insights mobile charts). size: sm 48 (Insights mobile) · md 64 (Insights score cards) · lg 80 (old kit). tone and value as ProgressBar; starts at 12 o'clock, clockwise. Centre…  
Code: &lt;CircularProgress value label hasLabel size tone /&gt;

## SegmentedProgress

SegmentedProgress: covered by this container (it has no docs container of its own). Progress in equal steps. Optional header (hasHeader): "Progress:" + value (Latin digits). count: 10 (default; steps of 10) · 5 (steps of 20). tone: neutral (bg.progress) · success (bg.progressSuccess; count=5 only). Remaining segments bg.progressTrack, radius.full.  
Code: &lt;SegmentedProgress count value tone hasHeader /&gt;
