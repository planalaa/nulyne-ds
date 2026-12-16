# Batch B — Storybook for developers: scripts, CI, deploy, docs generator (15 Dec 2026)

Branch `build/storybook-docs-ci`. This file recaps the plans (`docs/templates-plan.md` §6 and `docs/storybook-plan.md` S2-1, S2-5, S2-7) and lists exactly what the batch adds.

## Recap
1. **Docs addon + prop types (S2-1):** `@storybook/addon-docs` with `react-docgen-typescript`, so every component gets a Docs page, a props table showing its Figma values, and a code panel.
2. **Docs generated from Figma (S2-5):**
   - `docs/components/<Container>.md`, rendered by one shared Docs page template: the text first, then the primary story, the props table and the stories.
   - The converter applies `docs/placeholder-data.md`.
   - A drift check runs in `npm run build`.
3. **Figma link per story:** `@storybook/addon-designs` 13.0.0, with the URL taken from the set id in the snapshots.
4. **Accessibility tests (`test:a11y`):** axe on every story, Light / LTR and Dark / RTL. Known #26 findings are listed so they don't fail.
5. **Deploy:** Storybook is built into the sandbox site at `/storybook`, with `noindex` (header + `robots.txt`). It runs on Netlify, after Batch A (already merged).
6. **CI:** a GitHub Actions workflow on every PR to `main` (build + `test:a11y`). It needs no secrets.
7. **Tidy (S2-7):** Storybook's onboarding prompts turned off.

## Changes from the plan (found while setting up)
- **`test:a11y` runner:** `@storybook/test-runner` supports Storybook only up to 10 (latest 0.26.1). The Storybook 11 route is **`@storybook/addon-vitest` 11.0.5** (Vitest 5.1.2 in browser mode with Playwright 1.66.0): every story runs as a test, and the a11y addon fails it on violations. Locally it uses the installed Google Chrome (`channel: 'chrome'`), so there's no browser download; CI runs `npx playwright install chromium`.
- **Export transport:** a read-only `use_figma` script can't write files. Its result comes back through the conversation, so exporting 100 containers that way isn't practical. See "Export: open decision" below.

## What changed while building (15 Dec)
- **Prop types need no docgen package.** Storybook 11 extracts props on the server by default (`features.docgenServer`). The empty tables came from the Docs pages not being generated: a wrapper in `preview.tsx` kept Storybook from reading the `autodocs` tag. `react-docgen-typescript` was installed, then removed as unused.
- **Per-component defaults** (Figma link, known a11y rules): a small Vite transform in `main.ts` appends `__nlApply(meta);` to each story file (`sandbox/.storybook/meta-defaults.ts`). The story source stays as written, so Storybook's static readers still work. The set name is the meta's component, or the last part of its title when there's no component (GanttChart).
- **Onboarding checklist:** it's a per-user Storybook setting, not project config, and doesn't appear in the built Storybook, so `manager.ts` isn't needed.
- **Story files export only stories:** `heroSample` moved to `AuthHero.preview.tsx`; `sampleTokens` and `statusSample` are no longer exported. Storybook's test plugin treats every export as a story.
- **`test:a11y` result:** 592 / 592 pass in Dark / RTL and in Light / LTR, after the known list (`sandbox/.storybook/a11y-known.json`, 52 components, each with only the rules that fail).
  - **Known findings:** every one is traced to #26 rows 4–10, F113, or the accepted matrix-page landmarks and Tab name.
  - **New:** TableCell's `text.warning` caption on a selected row, 4.1:1 (F179, added to #26).

## How stories get their Figma link and known a11y rules (for front-end)
Story files stay plain CSF: `const meta = preview.meta({ title, component, … })` and `export const X = meta.story({…})`. Nothing about Figma is written in them. At build time (Storybook and Vitest), a small Vite transform in `sandbox/.storybook/main.ts` appends **one line** to every `*.stories.tsx`:

```ts
import { __nlApply } from '…/sandbox/.storybook/meta-defaults.ts';
__nlApply(meta);
```

**What `__nlApply(meta)` does** (`sandbox/.storybook/meta-defaults.ts`):
1. It finds the Figma set from the meta's `component` name, or from the last part of its `title` when there's no component.
2. It adds `parameters.design` (the Design tab's Figma link), using the set's node id from `docs/figma/*.txt`.
3. If the set is in `sandbox/.storybook/a11y-known.json`, it turns off only the listed axe rules for that component.
4. The story's own `parameters` still win.

**Why a transform and not a wrapper:** Storybook reads `preview.tsx` and the story files statically, for the tags and the index. A wrapper around `preview.meta` stops it reading `tags: ['autodocs']`. Appending a line after the meta keeps the source exactly as Storybook expects.

**Rules, enforced by `scripts/check-storybook.mjs` in `npm run build`:**
- **Every story file defines a top-level `const meta = preview.meta(`.** Without it the line can't apply, so the build fails.
- **Every story file's set is a Figma set in `docs/figma/*.txt`,** so the Design tab has a link. The only exception is the History screen, listed with a reason.
- **Story files export only stories.** Shared samples go in `*.preview.tsx`, because Storybook's test add-on treats every export as a story.

## Known a11y findings (`sandbox/.storybook/a11y-known.json`)
- **Format:** `component → { axeRule: reference }`. The reference is an F-number (audit), a `#26 row N` (open-questions), `F<n>: #26 · introduced <date> by …`, or `accepted: … (date)`; separate several with `;`. The build fails on an entry without one, or for a component with no stories.
- **The list may only shrink.** When a token or component fix lands, its entry is removed in the same PR. A new entry needs Alaa's OK and a reference first, as F179 got on 15 Dec.

## npm scripts (added or changed)
| Script | Command | Why |
|---|---|---|
| `build-storybook` | `npm run tokens && storybook build -c sandbox/.storybook -o sandbox/dist/storybook --quiet` | Static Storybook inside the sandbox site, served at `/storybook` |
| `test:a11y` | `vitest run --project storybook` | Every story as a test; axe via the a11y addon |
| `docs:convert` | `node scripts/figma-docs-to-md.mjs docs/figma/docs-raw docs/components` | Raw Figma read → generated Markdown + placeholders |
| `docs:check` | `node scripts/check-docs.mjs` | Drift check (fail / warn split as approved) |
| `build` (changed) | `npm run sandbox:check && npm run docs:check && node scripts/check-storybook.mjs && vite build --config sandbox/vite.config.ts` | Adds the docs drift check and the Storybook check (meta / Figma link / known list) |
| `build:site` (new, for Netlify) | `npm run build && npm run build-storybook` | One deploy with the sandbox at `/` and Storybook at `/storybook` |

## Files
| File | What |
|---|---|
| `package.json`, `package-lock.json` | New dev dependencies, pinned: `@storybook/addon-docs` 11.0.5, `@storybook/addon-designs` 13.0.0, `@storybook/addon-vitest` 11.0.5, `vitest` 5.1.2, `@vitest/browser` 5.1.2, `@vitest/browser-playwright` 5.1.2, `playwright` 1.66.0 |
| `sandbox/.storybook/main.ts` | Adds addon-docs, addon-designs and addon-vitest; `typescript.reactDocgen: 'react-docgen-typescript'`; `docs` settings |
| `sandbox/.storybook/preview.tsx` | `tags: ['autodocs']`; `docs.page` = the shared template; `design` parameter from the set id; a11y known-findings handling |
| `sandbox/.storybook/DocsPage.tsx` (new) | Shared Docs template: generated text + `Primary` + `Controls` + `Stories` |
| `vitest.config.ts` (new) | Storybook Vitest project, browser mode (Chrome locally, Chromium in CI) |
| `sandbox/.storybook/meta-defaults.ts` (new) | Figma link + known a11y rules per component (applied by the `main.ts` transform) |
| `sandbox/.storybook/a11y-known.json` (new) | Known #26 findings: story id → rule ids allowed to fail |
| `scripts/figma-docs-to-md.mjs` (new) | Converter: raw container JSON → `docs/components/<Container>.md`; applies `placeholder-data.md`; examples → JSX where the instance maps to a component |
| `scripts/check-docs.mjs`, `scripts/docs-lint.json` (new) | Drift check and stale-term list |
| `docs/figma/docs-map.json` (new) | Container id → sets, for page-named containers |
| `docs/figma/docs-raw/*.json`, `docs/components/*.md` (new) | Raw reads and generated docs — the first three (Button, Card, Panel) as the trial |
| `sandbox/public/robots.txt` (new) | `Disallow: /` |
| `netlify.toml` | `command = "npm run build:site"`; `X-Robots-Tag: noindex, nofollow` header on every path |
| `.github/workflows/pr-checks.yml` (new) | On pull requests to `main`: `npm ci`, `npm run build`, `npm run test:a11y` (Chromium installed) |

## Export: open decision (for Alaa)
The approved export (a read-only `use_figma` read, then the converter) works for a few containers. For all 100 it would pass every container's full text through the conversation (roughly 1 MB), which is slow and costly. Options:
- **A (recommended): a small local Figma plugin** ("NuLyne docs export", a development plugin in this repo, run from Figma desktop). It reads the containers and **downloads one JSON file** with the same raw format. You save it to `docs/figma/docs-raw/`, and `npm run docs:convert` does the rest. No token and no secret are involved, and nothing passes through the conversation.
- **B: the Figma REST API with a personal access token**, kept in a local environment variable and never committed. The export runs as `npm run docs:export`. You'd create the token, and in CI it would need a secret.

Until you decide, Batch B ships the converter, the template, the drift check and the trial docs for Button, Card and Panel, exported through `use_figma`.
