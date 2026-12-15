---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1403:499","name":"ActivityFeed · docs","page":"ActivityFeed","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-499"}
covers: [{"set":"TimelineItem","id":"1356:29","section":"TimelineItem · covered here"},{"set":"DayGroup","id":"1356:52","section":"DayGroup · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:2c5548f891d79483"
body-hash: "sha256:05f215d4ab983c02"
lint: []
---


## Overview

History feed (Strategy History): DayGroup headings with TimelineItem rows inside a card; a vertical line joins the markers of one day; “Load 20 more events” closes the list.

API: TimelineItem — time/timeAr · title/titleAr · description/descriptionAr + hasDescription · actor/actorAr · hasLineBefore · hasLineAfter · dir. DayGroup — day/dayAr + hasDay · date/dateAr · count (exposed Badge) · dir.  
Code: &lt;ActivityFeed days={[{ day, date, count, items }]} /&gt;  (items = TimelineItem props)

## Cases

```jsx
<DayGroup hasDay date="28 Aug 2026" day="Today">Today</DayGroup>
<TimelineItem hasDescription hasLineBefore hasLineAfter actor="Yasmin Fouad" description="Project 6 · Forecast Cost changed from AED 17.9M to AED 18.6M." title="Project cost forecast updated" time="10:42">10:42</TimelineItem>
<DayGroup date="28 Aug 2026" day="Today" hasDay>8 أحداث</DayGroup>
<TimelineItem actor="Yasmin Fouad" time="10:42" hasDescription hasLineAfter description="Project 6 · Forecast Cost changed from AED 17.9M to AED 18.6M." hasLineBefore title="Project cost forecast updated">ياسمين فؤاد</TimelineItem>
```

| Part | Style | Notes |
|---|---|---|
| Time | label.xs text.secondary · column 88 | 24-hour time, Western digits in both languages |
| Marker + line | 40 circle bg.infoSubtle with 8 dot icon.info; lines border.default 2 above and below | First row: hasLineBefore off; last row of a day: hasLineAfter off |
| Text | title title.xs text.primary · description body.md text.secondary | Description optional |
| Actor | bodyStrong.md text.primary · column 200, end-aligned | Person, team or System |
| Row | bottom border.subtle 1 · text padding space.md | Rows touch (gap 0) so the line is continuous |
| DayGroup | day body.md text.secondary · date title.xs · count Badge subtle info | Today / Yesterday, then date only |

## Composition

Card: bg.surface · border.subtle · radius.lg · padding space.md · gap 0. Order: DayGroup, its TimelineItems, next DayGroup… then a FILL secondary Button “Load 20 more events”. RTL: time on the right, actor on the left; the line stays under the marker.

A11y: one &lt;ol&gt; per day with an &lt;h3&gt; day heading; each item uses &lt;time datetime&gt;; Load more is a button and announces the new rows (aria-live polite).

## Rules

Newest first; group by day.

Keep titles to one line; details go in the description.

Don’t use it for comments or chat (use FeedbackNote). Added 1 Dec 2026.

## TimelineItem

TimelineItem: covered by this container (it has no docs container of its own). One event in ActivityFeed: time · rail (line before, marker, line after — lines join the markers of the rows above and below) · title + description · actor. First row: hasLineBefore off; last row of a day: hasLineAfter off.  
Code: &lt;TimelineItem time title actor description /&gt;

## DayGroup

DayGroup: covered by this container (it has no docs container of its own). Day heading in ActivityFeed: relative day (Today / Yesterday, optional) + date + event count Badge. Dates follow the date rule; the count uses Latin digits.  
Code: &lt;DayGroup day date count&gt;{TimelineItems}&lt;/DayGroup&gt;
