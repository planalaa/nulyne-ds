---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"529:22","name":"ScalePreview · docs","page":"ScalePreview","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=529-22"}
covers: [{"set":"ScalePreview","id":"528:83"},{"set":"LevelItem","id":"528:38","section":"LevelItem · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:2ea2225a1f242e88"
body-hash: "sha256:49bebf8f95eab22d"
lint: []
---
## Overview

ScalePreview · LevelItem

ScalePreview: a read-only summary under each Scale select in the Assessment Builder. LevelItem: one level of a level scale (colour dot + “Name (range)”).

When to use: ScalePreview under the Score Scale and Level Scale selects. LevelItem in ScalePreview, on Level Scales cards and in the Create Level Scale preview.

When not to use: editing a scale (Level Scales / Score Scales pages); chart legends (ChartLegendItem).

Rules: type=score shows the scale name, “Type: …” and “Range: …”. type=level shows the scale name and one LevelItem per level, in order. Level colours come from the level palette chart.level.1–5 (Light = Insights defaults; Dark adapts). The Level Scale colour picker offers this palette, so saved levels keep a token, not a hex, and follow Dark mode. The dot never carries meaning alone: the label names the level. Box: bg.page, radius.md, padding / gap space.sm; levels gap space.xs.

Code: &lt;ScalePreview type="score" name type range /&gt; · &lt;ScalePreview type="level" name levels={[{ name, from, to, color: "level-1" }]} /&gt; · &lt;LevelItem color="level-3" label="Defined (41–60%)" /&gt;. Render levels as a list (&lt;ul&gt;); the dot is decorative (aria-hidden).

## Changes from the reference

| Insights | V1.0 | Why |
|---|---|---|
| Level colours as raw hex picked per level | Palette tokens chart/level/1–5 (Light / Dark) | Dark mode, shared with code |
| Text 12 px, #6E829F / #000 | body.sm text.secondary / bodyStrong.md text.primary | Tokens, contrast |
| Box #FAFAFA, radius 6 | bg.page, radius.md | Tokens |

## Anatomy

ScalePreview  
1  title (scale name): bodyStrong.md text.primary  
2  type=score: typeLine + rangeLine, body.sm text.secondary  
2  type=level: levels slot with LevelItems, gap space.xs  
LevelItem  
3  dot 10, chart.level.N  
4  label body.sm text.secondary, gap space.xs

## Properties

| Component · property | Values | Default | Notes |
|---|---|---|---|
| ScalePreview · type | score \| level | score |  |
| ScalePreview · title, typeLine, rangeLine (+Ar) | text | 1–5 Scale · Type: Range · Range: 1–5 | Set title to the level scale name for type=level |
| ScalePreview · levels | slot | 5 LevelItems | type=level only |
| LevelItem · level | 1 \| 2 \| 3 \| 4 \| 5 | 1 | Colour token chart.level.N |
| LevelItem · label (+Ar) | text | Initial (0–20%) | “Name (from–to%)” |
| dir (both) | ltr \| rtl | ltr |  |

## Level palette tokens

| Token | Light | Dark | Default level |
|---|---|---|---|
| chart/level/1 | color/red/500 #EF4444 | color/red/400 | Initial |
| chart/level/2 | color/amber/600 #F59E0B | color/amber/600 | Repeatable |
| chart/level/3 | color/amber/400 #FCD34D | color/amber/400 | Defined |
| chart/level/4 | color/secondary/600 #15A3C7 | color/secondary/500 | Managed |
| chart/level/5 | color/green/500 #22C55E | color/green/400 | Optimized |

## Do / Don't

### Do

Pick level colours from the palette so they adapt to Dark mode.

### Don't

Let users type any hex for a level; it can’t adapt and may disappear in Dark.

## LevelItem

LevelItem: covered by this container (it has no docs container of its own). Level dot (chart/level/N) + label. Used in ScalePreview and level-scale cards.  
Code: &lt;LevelItem label level /&gt;
