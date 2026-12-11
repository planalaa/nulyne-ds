# How we build

## New component, pattern or template
1. **Reference audit** — read the reference screens (Insights / old kit; Strategy for what's needed). Write a scan: what exists, gaps, proposed decisions as A / B.
2. **Alaa decides** the A / B items.
3. **Options on the Playground** (DS file, page Playground) when the look is open. Alaa approves.
4. **Build LTR** — native, fully tokenised, from DS components and semantic tokens. Screenshot check.
5. **Build RTL** — Arabic copy, mirrored, digits rule.
6. **Checks** — binding audit (no raw values, no primitives), Dark preview, compare with the reference.
7. **Document** — docs container on its page, Changelog line, front-end handoff section (API in code form).

## Figma changes
- Explain the exact change (what, where, node ids, before → after) and wait for Alaa's OK. Reading and auditing need no OK.
- Return node ids from every change; check with a screenshot.
- Never edit the reference files.

## Gotchas learned in this file
- Size overrides inside instances don't persist; padding overrides do. Bar lengths use padding.
- Switching an instance's `dir` resets padding and text overrides: re-apply them.
- Slots (`createSlot`): content inside is editable; a frame inside an instance can't be reparented — clone it out.
- Overlays: a full-width `layoutPositioning=ABSOLUTE` frame as the first child draws behind the content.
- Cloned variants lose `componentPropertyReferences`: copy them from the source. Component sets need AUTO sizing and `clipsContent=false`.
- Spread shadows only render on frames that clip content.
- Template content lives in AppShell / Modal slots, which `findAll` doesn't reach: walk slots by hand in audits.
- Image upload to Figma is blocked by the proxy: use reference links.

## Versions
- Semantic versioning on the Changelog page; the Cover shows the version. Current: v0.6.
- Daily update for Mustafa: date line "DD | Mon | YYYY", then "يعطيك العافية يارب مصطفى", then "Done:" bullets, then "Next:" split into Components / Patterns / Templates.
