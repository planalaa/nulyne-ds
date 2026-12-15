// Converts raw Figma docs-container reads (scripts/figma-docs-export.js) into generated Markdown docs.
// Usage: node scripts/figma-docs-to-md.mjs <raw-dir=docs/figma/docs-raw> <out-dir=docs/components>
// - One file per container: docs/components/<Container>.md, never edited by hand (body-hash).
// - Applies docs/placeholder-data.md (the ```json block) to all exported text and example content.
// - "Preview …" sections are dropped: Storybook's live stories replace them.
// - Examples become JSX where the instance maps to a component; slot compositions become a Figma link.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [rawDir = 'docs/figma/docs-raw', outDir = 'docs/components'] = process.argv.slice(2);
const FILE = 'RngKUPOsHTpz8bVBrAzQ7M';
const url = (id) => `https://www.figma.com/design/${FILE}/?node-id=${id.replace(':', '-')}`;
const sha = (s) => 'sha256:' + crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

const placeholder = JSON.parse(fs.readFileSync('docs/placeholder-data.md', 'utf8').match(/```json\n([\s\S]*?)\n```/)[1]);
const scrub = (s) => placeholder.replace.reduce((t, [a, b]) => t.split(a).join(b), s);
const lintTerms = JSON.parse(fs.readFileSync('scripts/docs-lint.json', 'utf8'));
const docsMap = JSON.parse(fs.readFileSync('docs/figma/docs-map.json', 'utf8')).containers;

// Set name → id, and variant property values, from the snapshots.
const sets = new Map();
for (const f of ['component-sets', 'data-display-sets', 'pattern-sets']) {
  for (const line of fs.readFileSync(`docs/figma/${f}.txt`, 'utf8').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [, name, id] = line.split('|');
    sets.set(name, id);
  }
}

// Markdown text: keep `<Component …>` readable without being parsed as HTML.
const md = (s) => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cell = (s) => md(s).replace(/\|/g, '\\|').replace(/\n/g, '<br>');

// Figma instance props → JSX (registry rule: same names; dir and interaction states are not props).
function jsx(c, p, label) {
  const attrs = [];
  let children = '';
  for (const [k, v] of Object.entries(p)) {
    if (k === 'dir' || /Ar$/.test(k)) continue;
    // An icon swap only matters when its switch is on (Figma keeps the swap value either way).
    const sw = 'has' + k[0].toUpperCase() + k.slice(1);
    if (sw in p && p[sw] === false && typeof v === 'string') continue;
    if (/^is[A-Z]/.test(k) && v === false) continue;
    if (k === 'state') { if (v === 'disabled') attrs.push('isDisabled'); continue; }
    if (k === 'label' || k === 'text') { children = String(v); continue; }
    if (typeof v === 'boolean') { attrs.push(v ? k : `${k}={false}`); continue; }
    if (typeof v === 'string' && v.startsWith('icon/')) {
      const name = v.slice(5).split(/[-_ ]/).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
      attrs.push(`${k}={${name}}`); continue;
    }
    attrs.push(`${k}=${JSON.stringify(String(v))}`);
  }
  if (!children) children = label || '';
  const open = `<${c}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  return children ? `${open}>${children}</${c}>` : `${open} />`;
}

function renderBlocks(blocks, sectionName, containerName) {
  const out = [];
  // The first text of a section repeats its name (or the container's title): the heading already says it.
  if (blocks[0] && blocks[0].t === 'text' && [sectionName, containerName, sectionName.replace(/ · covered here$/, '')].includes(blocks[0].s.trim())) blocks = blocks.slice(1);
  let examples = [];
  const flush = () => { if (examples.length) { out.push('```jsx\n' + examples.join('\n') + '\n```'); examples = []; } };
  for (const b of blocks) {
    if (b.t === 'example') { examples.push(scrub(jsx(b.c, b.p, b.s))); continue; }
    flush();
    if (b.t === 'text' && /^(Do|Don't)$/.test(b.s.trim())) out.push(`### ${b.s.trim()}`);
    else if (b.t === 'text') out.push(md(scrub(b.s)).replace(/\n/g, '  \n'));
    else if (b.t === 'table') {
      const [head, ...rows] = b.rows.map((r) => r.map((c) => cell(scrub(c))));
      out.push(['| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|', ...rows.map((r) => '| ' + r.join(' | ') + ' |')].join('\n'));
    } else if (b.t === 'image') out.push(`*Example (${b.c}): see [the Figma frame](${url(b.id)}).*`);
  }
  flush();
  return out.join('\n\n');
}

fs.mkdirSync(outDir, { recursive: true });
let n = 0;
for (const file of fs.readdirSync(rawDir).filter((f) => f.endsWith('.json')).sort()) {
  const rawText = fs.readFileSync(path.join(rawDir, file), 'utf8');
  for (const c of [].concat(JSON.parse(rawText))) {
    const own = c.container.name.replace(/ · docs$/, '');
    const covers = [];
    if (sets.has(own)) covers.push({ set: own, id: sets.get(own) });
    for (const s of c.sections) {
      const m = s.name.match(/^(.+) · covered here$/);
      if (m && sets.has(m[1])) covers.push({ set: m[1], id: sets.get(m[1]), section: s.name });
    }
    for (const set of docsMap[c.container.id] || []) if (!covers.some((x) => x.set === set)) covers.push({ set, id: sets.get(set), via: 'docs-map' });

    const body = c.sections
      .filter((s) => !/^Preview/.test(s.name))
      .map((s) => {
        const m = s.name.match(/^(.+) · covered here$/);
        const title = s.name === '(top)' ? '' : `## ${m ? m[1] : s.name}\n\n`;
        return title + renderBlocks(s.blocks, s.name, c.container.name.replace(/ · docs$/, ''));
      })
      .join('\n\n') + '\n';

    const lint = [];
    for (const [term, rule] of Object.entries(lintTerms.warn)) if (new RegExp(rule.pattern, rule.flags || '').test(body)) lint.push(`${term}: ${rule.message}`);

    const front = [
      '---',
      '# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.',
      `figma: ${JSON.stringify({ file: FILE, container: c.container.id, name: c.container.name, page: c.page.name, url: url(c.container.id) })}`,
      `covers: ${JSON.stringify(covers)}`,
      `status: ${JSON.stringify('stable')}`,
      `exported: ${JSON.stringify(new Date().toISOString().slice(0, 10))}`,
      `source-hash: ${JSON.stringify(sha(JSON.stringify(c)))}`,
      `body-hash: ${JSON.stringify(sha(body))}`,
      `lint: ${JSON.stringify(lint)}`,
      '---',
      '',
    ].join('\n');
    const name = own.replace(/[^A-Za-z0-9&]+/g, '-').replace(/-+$/, '');
    fs.writeFileSync(path.join(outDir, `${name}.md`), front + body);
    n++;
  }
}
console.log(`Converted ${n} container(s) → ${outDir}`);
