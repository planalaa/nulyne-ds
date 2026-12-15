// Full docs export through the Figma REST API (read-only), local only — never in CI.
// Usage: npm run docs:export [-- <container id> …]   (then npm run docs:convert && npm run docs:check)
// With ids, only those containers are re-exported; the other raw files stay as they are.
// Needs FIGMA_TOKEN in the git-ignored .env: a personal access token with the scope
// "File content: Read-only" (file_content:read) and an expiry. The token is never printed or written anywhere.
// Writes docs/figma/docs-raw/<container-id>.json in the same raw format as scripts/figma-docs-export.js.
import fs from 'node:fs';
import path from 'node:path';

const FILE = 'RngKUPOsHTpz8bVBrAzQ7M';
const OUT = 'docs/figma/docs-raw';
const API = 'https://api.figma.com/v1';

function readToken() {
  if (!fs.existsSync('.env')) throw new Error('No .env: copy .env.example to .env and add FIGMA_TOKEN (see the comment in .env.example).');
  const line = fs.readFileSync('.env', 'utf8').split('\n').find((l) => l.startsWith('FIGMA_TOKEN='));
  const token = line ? line.slice('FIGMA_TOKEN='.length).trim().replace(/^["']|["']$/g, '') : '';
  if (!token) throw new Error('FIGMA_TOKEN is empty in .env.');
  return token;
}
const TOKEN = readToken();

async function get(url, attempt = 0) {
  const res = await fetch(url, { headers: { 'X-Figma-Token': TOKEN } });
  if ((res.status === 429 || res.status >= 500) && attempt < 5) {
    const wait = res.status === 429 ? Number(res.headers.get('retry-after') || 30) * 1000 : 5000 * (attempt + 1);
    console.log(`${res.status === 429 ? 'Rate limited' : `Figma server error ${res.status}`}; retrying in ${Math.round(wait / 1000)} s`);
    await new Promise((r) => setTimeout(r, wait));
    return get(url, attempt + 1);
  }
  if (!res.ok) throw new Error(`Figma API ${res.status} for ${url.replace(TOKEN, '***')}: ${(await res.text()).slice(0, 120)}`);
  return res.json();
}

// 1. Containers: top-level "… · docs" frames on the pages between "— Components —" and "— Templates".
const top = await get(`${API}/files/${FILE}?depth=2`);
const pages = top.document.children;
const from = pages.findIndex((p) => /— Components —/.test(p.name));
const to = pages.findIndex((p) => /— Templates/.test(p.name));
const containers = [];
for (const p of pages.slice(from + 1, to)) {
  for (const c of p.children || []) if (c.type === 'FRAME' && / · docs$/.test(c.name)) containers.push({ id: c.id, name: c.name, page: { id: p.id, name: p.name.trim() } });
}
const only = process.argv.slice(2);
if (only.length) {
  const missing = only.filter((id) => !containers.some((c) => c.id === id));
  if (missing.length) throw new Error(`Not a docs container: ${missing.join(', ')}`);
  containers.splice(0, containers.length, ...containers.filter((c) => only.includes(c.id)));
}
console.log(`Found ${containers.length} docs containers${only.length ? ' (only the ids given)' : ''}.`);

// 2. Same block rules as scripts/figma-docs-export.js, on REST JSON.
const visible = (n) => n.visible !== false;
const byPos = (a, b) => (a.absoluteBoundingBox?.y ?? 0) - (b.absoluteBoundingBox?.y ?? 0) || (a.absoluteBoundingBox?.x ?? 0) - (b.absoluteBoundingBox?.x ?? 0);
const ordered = (n) => (n.layoutMode && n.layoutMode !== 'NONE' ? n.children || [] : [...(n.children || [])].sort(byPos));
const all = (n, pred, out = []) => { for (const c of n.children || []) { if (pred(c)) out.push(c); all(c, pred, out); } return out; };
const texts = (n) => all(n, (x) => x.type === 'TEXT');
const isRow = (n) => n.layoutMode === 'HORIZONTAL' && (n.children || []).length > 1 && n.children.every((k) => k.type === 'TEXT' || (k.type === 'FRAME' && !all(k, (x) => x.type === 'INSTANCE').length && texts(k).length <= 1));
const cellText = (k) => (k.type === 'TEXT' ? k.characters : (texts(k)[0] || { characters: '' }).characters).trim();

function setName(componentId, ctx) {
  const comp = ctx.components[componentId];
  if (!comp) return null;
  const set = comp.componentSetId && ctx.componentSets[comp.componentSetId];
  return set ? set.name : comp.name;
}
function example(inst, ctx) {
  const name = setName(inst.componentId, ctx);
  if (!name || /^icon\//.test(name) || name === 'Flag') return null;
  const p = {};
  for (const [k, v] of Object.entries(inst.componentProperties || {})) {
    const key = k.split('#')[0];
    p[key] = v.type === 'INSTANCE_SWAP' ? (ctx.components[v.value]?.name ?? v.value) : v.value;
  }
  const label = texts(inst).find(visible);
  const hasSlotContent = all(inst, (x) => x.type === 'SLOT' && (x.children || []).length).length > 0;
  return hasSlotContent ? { t: 'image', id: inst.id, c: name } : { t: 'example', c: name, p, s: label ? label.characters : '' };
}
function blocks(node, out, ctx) {
  if (!visible(node)) return;
  if (node.type === 'TEXT') { if (node.characters.trim()) out.push({ t: 'text', s: node.characters }); return; }
  if (node.type === 'INSTANCE') { const e = example(node, ctx); if (e) out.push(e); return; }
  if (!node.children) return;
  if (isRow(node)) {
    const row = ordered(node).map(cellText);
    const last = out[out.length - 1];
    if (last && last.t === 'table') last.rows.push(row); else out.push({ t: 'table', rows: [row] });
    return;
  }
  for (const k of ordered(node)) blocks(k, out, ctx);
}

// 3. Fetch in small batches and write one raw file per container.
fs.mkdirSync(OUT, { recursive: true });
const BATCH = 1; // one container per request: large batches hit 503 at Figma's gateway (15 Dec)
let written = 0;
for (let i = 0; i < containers.length; i += BATCH) {
  const batch = containers.slice(i, i + BATCH);
  const data = await get(`${API}/files/${FILE}/nodes?ids=${batch.map((c) => encodeURIComponent(c.id)).join(',')}`);
  for (const c of batch) {
    const node = data.nodes[c.id];
    if (!node) { console.log(`Missing ${c.name} (${c.id})`); continue; }
    const ctx = { components: node.components || {}, componentSets: node.componentSets || {} };
    const sections = [];
    let current = null;
    for (const child of node.document.children || []) {
      if (child.type === 'FRAME' && /^Preview/.test(child.name)) { current = null; continue; }
      if (child.type === 'FRAME' && child.name !== 'table') { current = { name: child.name, blocks: [] }; sections.push(current); blocks(child, current.blocks, ctx); }
      else { if (!current) { current = { name: '(top)', blocks: [] }; sections.push(current); } blocks(child, current.blocks, ctx); }
    }
    const raw = [{ container: { id: c.id, name: c.name }, page: c.page, sections }];
    fs.writeFileSync(path.join(OUT, `${c.id.replace(':', '-')}.json`), JSON.stringify(raw) + '\n');
    written++;
  }
  console.log(`${Math.min(i + BATCH, containers.length)} / ${containers.length}`);
}
console.log(`Wrote ${written} raw container file(s) to ${OUT}.`);
