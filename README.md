# NuLyne Design System — tokens, sandbox and Storybook

The NuLyne DS V1.0 working folder: rules and audits (`docs/`), the token export from Figma (`tokens/`), the generated CSS (`build/css/`) and a **preview sandbox** of every component and pattern (`sandbox/`). The sandbox is not product code: front-end builds the product in Next.js. Start with `CLAUDE.md` and `docs/system.md`.

## Requirements
- Node 22 or newer (`node -v`) and npm.
- `npm install` once (this restores `node_modules/`, which is not in Git).

## Commands
| Command | What it does |
|---|---|
| `npm run tokens` | Builds `build/css/tokens.css` (Light, `:root`) and `build/css/tokens.dark.css` (`[data-theme="dark"]`) from `tokens/*.json` with Style Dictionary 4, then checks every `var()` link and name. Never edit `build/css/` by hand. |
| `npm run dev` | Runs `tokens`, then the sandbox (Vite) at http://localhost:5173 — Tokens, Components (`#components`) and Patterns (`#patterns`) pages, with Light / Dark and LTR / RTL switches. The Assessment History screen: http://localhost:5173/#screen-history (add `?dir=rtl&theme=dark`). |
| `npm run storybook` | Runs `tokens`, then Storybook 11 at http://localhost:6006 (Theme and Direction in the toolbar, accessibility panel on). |
| `npm run sandbox:check` | `tokens` + TypeScript + the raw-value scan (no raw colour or size outside `sandbox/src/no-token.css`) + the variant check (every Figma variant exists in code, from `docs/figma/*-sets.txt`). |
| `npm run build` | `sandbox:check`, `docs:check`, the Storybook check (`scripts/check-storybook.mjs`), then a production build of the sandbox to `sandbox/dist/` (not in Git). |
| `npm run build-storybook` | Static Storybook in `sandbox/dist/storybook/` (served at `/storybook` on the preview site). |
| `npm run build:site` | `build` + `build-storybook`: what Netlify runs. The site sends `X-Robots-Tag: noindex` and `robots.txt` blocks crawlers. |
| `npm run test:a11y` | Every Storybook story as a test in Chrome (Vitest + the a11y addon), Light / LTR then Dark / RTL. Known findings: `sandbox/.storybook/a11y-known.json`. |
| `npm run docs:convert` | Raw Figma docs-container reads (`docs/figma/docs-raw/`, from `scripts/figma-docs-export.js`) → generated `docs/components/*.md`, with `docs/placeholder-data.md` applied. Never edit the output: edit Figma. |
| `npm run docs:check` | Docs drift check: hand edits, set ids, Figma values in Properties tables, uncovered names (fail); stale terms and held names (warn). |
| `npm run tokens:export -- <raw-dir>` | Converts a raw read of the Figma variables into the DTCG files in `tokens/` (see `scripts/figma-to-dtcg.mjs`). Alaa owns the export; front-end owns the real pipeline (Mohammed Bash). |

## Where things are
- `tokens/` — DTCG JSON: `primitives.json`, `semantic.light.json`, `semantic.dark.json`, `components.json`.
- `build/css/` — generated CSS (committed so front-end can diff versions).
- `sandbox/src/components/` — the 88 component sets (+ helpers); `sandbox/src/patterns/` — the 59 patterns; `sandbox/src/screens/` — screens built from them. Each has its `.variants.ts`, CSS, stories and a preview sample.
- `sandbox/src/no-token.css` — the only place raw values live (`--sandbox-*`), each marked "no token" or "preview only".
- `docs/component-build-plan.md` (status per set), `docs/component-registry.md` (Figma property → code prop), `docs/audit-2026-12-11.md` (findings with F-numbers), `docs/open-questions.md`, `docs/frontend-meeting.md`.

## Git
Local only for now: no remote, nothing pushed. The front-end handoff is one file, sent after migration.

## Storybook: Figma links and known a11y findings
Story files are plain CSF (`const meta = preview.meta({ title, component })`). At build time, `sandbox/.storybook/main.ts` appends `__nlApply(meta);` to each story file. That adds the Figma link (Design tab) from `docs/figma/*.txt` and turns off only the axe rules listed for that component in `sandbox/.storybook/a11y-known.json`.

`npm run build` fails if:
- a story file has no top-level `const meta = preview.meta(`;
- its set isn't a Figma set;
- a known-list entry has no reference (F-number, `#26 row N`, `F<n>: #26 · introduced <date> by …`, or `accepted: … (date)`).

The known list only shrinks. Details: `docs/batch-b.md`.

