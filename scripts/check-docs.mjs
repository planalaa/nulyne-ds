// Docs drift check (npm run docs:check, part of npm run build). No Figma access needed.
// FAIL: a generated file was edited by hand (body-hash) · a covers set id doesn't match docs/figma/*.txt ·
//       a value in a Properties table isn't one of the set's Figma variant values ·
//       a reference name from docs/placeholder-data.md is still in the exported text.
// WARN: stale terms (scripts/docs-lint.json, incl. the F178 names held for front-end) ·
//       story sets without docs yet (until the full export lands).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DIR = 'docs/components';
const fails = [], warns = [];
const sha = (s) => 'sha256:' + crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

// Snapshots: set name → { id, variant values per property }.
const sets = new Map();
for (const f of ['component-sets', 'data-display-sets', 'pattern-sets']) {
  for (const line of fs.readFileSync(`docs/figma/${f}.txt`, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [, name, id, , props] = line.split('|');
    const variants = {};
    for (const m of (props || '').matchAll(/(\w+)=\[([^\]]*)\]/g)) variants[m[1]] = m[2].split(',');
    sets.set(name, { id, variants });
  }
}
const placeholder = JSON.parse(fs.readFileSync('docs/placeholder-data.md', 'utf8').match(/```json\n([\s\S]*?)\n```/)[1]);
const lint = JSON.parse(fs.readFileSync('scripts/docs-lint.json', 'utf8')).warn;

const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md')) : [];
const documented = new Set();
for (const file of files) {
  const text = fs.readFileSync(path.join(DIR, file), 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { fails.push(`${file}: no front matter`); continue; }
  const front = Object.fromEntries(m[1].split('\n').filter((l) => /^[a-z-]+: /.test(l)).map((l) => { const i = l.indexOf(': '); return [l.slice(0, i), JSON.parse(l.slice(i + 2))]; }));
  const body = m[2];
  if (front['body-hash'] !== sha(body)) fails.push(`${file}: edited by hand (body-hash differs) — re-run npm run docs:convert, or edit Figma`);
  for (const c of front.covers || []) {
    documented.add(c.set);
    const s = sets.get(c.set);
    if (!s) fails.push(`${file}: covers ${c.set}, not in docs/figma/*.txt`);
    else if (s.id !== c.id) fails.push(`${file}: ${c.set} id ${c.id} ≠ snapshot ${s.id}`);
  }
  // Properties table: a row whose first cell is a variant property of a covered set lists only Figma values.
  const own = (front.covers || [])[0] && sets.get(front.covers[0].set);
  const props = body.split(/\n## /).find((s) => s.startsWith('Properties'));
  if (own && props) {
    for (const row of props.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('|---'))) {
      const cells = row.split(' | ').map((c) => c.replace(/^\| |\s*\|$/g, '').trim());
      const prop = cells[0];
      if (!own.variants[prop]) continue;
      const listed = (cells[2] || '').split(/\s*·\s*/).map((v) => v.replace(/\s*\(.*$/, '').replace(/,.*$/, '').trim()).filter((v) => /^[a-zA-Z0-9]+$/.test(v));
      for (const v of listed) if (!own.variants[prop].includes(v) && !['ltr', 'rtl'].includes(v)) {
        if (/^(disabled|isDisabled)$/.test(v)) warns.push(`${file}: ${prop} lists "${v}" (held for front-end, F178)`);
        else fails.push(`${file}: Properties lists ${prop} "${v}", not a Figma value (${own.variants[prop].join(' · ')})`);
      }
    }
  }
  for (const name of placeholder.names) if (body.includes(name)) fails.push(`${file}: "${name}" is not covered by docs/placeholder-data.md`);
  for (const [term, rule] of Object.entries(lint)) if (new RegExp(rule.pattern, rule.flags || '').test(body)) warns.push(`${file}: ${term} — ${rule.message}`);
}

// Story sets without docs (warning until the full export is in the repo).
const storySets = new Set();
for (const f of fs.readdirSync('sandbox/src', { recursive: true }).filter((f) => String(f).endsWith('.variants.ts'))) {
  const m = fs.readFileSync(path.join('sandbox/src', String(f)), 'utf8').match(/figmaSet = '([^']+)'/);
  if (m) storySets.add(m[1]);
}
const missing = [...storySets].filter((s) => !documented.has(s));
if (missing.length) warns.push(`${missing.length} of ${storySets.size} sets have no generated docs yet (export pending: docs/batch-b.md)`);
const pending = JSON.parse(fs.readFileSync('docs/figma/docs-map.json', 'utf8')).pending?.sets ?? [];
for (const s of pending) warns.push(`${s}: no docs section of its own yet — shows its page's container text (item 9 draft waiting for review)`);

for (const w of warns) console.log(`WARN  ${w}`);
for (const f of fails) console.log(`FAIL  ${f}`);
console.log(`Docs check: ${files.length} file(s), ${documented.size} set(s) documented, ${fails.length} failure(s), ${warns.length} warning(s).`);
process.exit(fails.length ? 1 : 0);
