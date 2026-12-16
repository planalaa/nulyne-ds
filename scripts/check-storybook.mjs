// Storybook checks (part of npm run build).
// 1. Every story file defines `const meta = preview.meta(`: main.ts appends `__nlApply(meta);` to each story file,
//    which adds the Figma link (Design tab) and the known a11y rules. A file without it gets neither.
// 2. Every story file's set (meta `component`, or the last part of its title) is a Figma set in docs/figma/*.txt,
//    so the Design tab has a link — unless it's listed in NO_FIGMA_SET below with a reason.
// 3. sandbox/.storybook/a11y-known.json: every rule has a reference (F-number, #26 row, or "accepted: … (date)"),
//    and every component has stories. The list may only shrink (see the note in the file).
import fs from 'node:fs';
import path from 'node:path';

const fails = [];
const NO_FIGMA_SET = {
  AssessmentHistory: 'screen built from patterns; becomes ListTemplate case=history in T3',
};

const sets = new Set();
for (const f of ['component-sets', 'data-display-sets', 'pattern-sets']) {
  for (const line of fs.readFileSync(`docs/figma/${f}.txt`, 'utf8').split('\n')) if (line && !line.startsWith('#')) sets.add(line.split('|')[1]);
}

const storyFiles = fs.readdirSync('sandbox/src', { recursive: true }).map(String).filter((f) => f.endsWith('.stories.tsx'));
const storySets = new Set();
for (const rel of storyFiles) {
  const code = fs.readFileSync(path.join('sandbox/src', rel), 'utf8');
  if (!/^const meta = preview\.meta\(/m.test(code)) { fails.push(`${rel}: no top-level \`const meta = preview.meta(\` — the Figma link and known a11y rules can't be applied`); continue; }
  const metaSrc = code.slice(code.indexOf('const meta = preview.meta('));
  const component = metaSrc.match(/^const meta = preview\.meta\(\{[^\n]*?\bcomponent: ([A-Z][A-Za-z0-9]*)/m)?.[1];
  const title = metaSrc.match(/title: '([^']+)'/)?.[1] ?? '';
  const name = component ?? title.split('/').pop();
  storySets.add(name);
  if (!sets.has(name) && !NO_FIGMA_SET[name]) fails.push(`${rel}: "${name}" is not a Figma set in docs/figma/*.txt — no Design-tab link (add the set, or list it in NO_FIGMA_SET with a reason)`);
}

const known = JSON.parse(fs.readFileSync('sandbox/.storybook/a11y-known.json', 'utf8')).components;
const REF = /^(F\d+|#26 row \d+[a-z]?|F\d+: #26 · introduced \d{1,2} [A-Z][a-z]{2} by .+|accepted: .+ \(\d{1,2} [A-Z][a-z]{2}\))$/;
for (const [comp, rules] of Object.entries(known)) {
  if (!storySets.has(comp)) fails.push(`a11y-known.json: ${comp} has no stories — remove the entry`);
  for (const [rule, ref] of Object.entries(rules)) {
    const refs = String(ref).split(/;\s*|,\s*(?=F\d|#26 row|accepted:)/);
    if (!refs.length || refs.some((r) => !REF.test(r))) fails.push(`a11y-known.json: ${comp} › ${rule}: "${ref}" is not an F-number, a #26 row or "accepted: … (date)"`);
  }
}

for (const f of fails) console.log(`FAIL  ${f}`);
console.log(`Storybook check: ${storyFiles.length} story files, ${Object.keys(known).length} known-list components, ${fails.length} failure(s).`);
process.exit(fails.length ? 1 : 0);
