// Read-only Figma Plugin API script: export docs containers as raw JSON for scripts/figma-docs-to-md.mjs.
// Runs as a `use_figma` script (set CONTAINER_IDS below) or inside a local dev plugin (Batch B, option A).
// It never writes to the file. Output: [{ container, page, sections: [{ name, blocks }] }]
// Block types: { t: 'text', s } · { t: 'table', rows: [[cell, …], …] } ·
//              { t: 'example', c: set name, p: { prop: value }, s: label text } · { t: 'image', id: node id }
const CONTAINER_IDS = globalThis.NL_CONTAINER_IDS || [];

const inInstance = (n) => { for (let p = n.parent; p; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };
const ordered = (n) => (n.layoutMode && n.layoutMode !== 'NONE' ? n.children : [...n.children].sort((a, b) => a.y - b.y || a.x - b.x));
const isRow = (n) => n.layoutMode === 'HORIZONTAL' && n.children.length > 1 && n.children.every((k) => k.type === 'TEXT' || (k.type === 'FRAME' && !k.findOne((x) => x.type === 'INSTANCE') && k.findAll((x) => x.type === 'TEXT').length <= 1));
const cellText = (k) => (k.type === 'TEXT' ? k.characters : (k.findOne((x) => x.type === 'TEXT') || { characters: '' }).characters).trim();

async function example(inst) {
  const main = await inst.getMainComponentAsync();
  if (!main) return null;
  const set = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent : null;
  const name = set ? set.name : main.name;
  if (/^icon\//.test(name) || name === 'Flag') return null;
  const p = {};
  for (const [k, v] of Object.entries(inst.componentProperties || {})) {
    const key = k.split('#')[0];
    if (v.type === 'INSTANCE_SWAP') { const sw = await figma.getNodeByIdAsync(v.value); p[key] = sw ? sw.name : v.value; }
    else p[key] = v.value;
  }
  const label = inst.findOne((x) => x.type === 'TEXT' && x.visible);
  // Slot compositions (Card, Panel, patterns) are exported as images; components as props.
  const hasSlotContent = !!inst.findOne((x) => x.type === 'SLOT' && x.children && x.children.length);
  return hasSlotContent ? { t: 'image', id: inst.id, c: name } : { t: 'example', c: name, p, s: label ? label.characters : '' };
}

async function blocks(node, out) {
  if (node.visible === false) return;
  if (node.type === 'TEXT') { if (!inInstance(node) && node.characters.trim()) out.push({ t: 'text', s: node.characters }); return; }
  if (node.type === 'INSTANCE') { const e = await example(node); if (e) out.push(e); return; }
  if (!('children' in node)) return;
  if (isRow(node)) {
    const row = ordered(node).map(cellText);
    const last = out[out.length - 1];
    if (last && last.t === 'table') last.rows.push(row); else out.push({ t: 'table', rows: [row] });
    return;
  }
  for (const k of ordered(node)) await blocks(k, out);
}

const result = [];
for (const id of CONTAINER_IDS) {
  const d = await figma.getNodeByIdAsync(id);
  let page = d; while (page.type !== 'PAGE') page = page.parent;
  const sections = [];
  let current = null;
  for (const child of d.children) {
    if (child.type === 'FRAME' && /^Preview/.test(child.name)) { current = null; continue; } // live stories replace previews
    if (child.type === 'FRAME' && child.name !== 'table') { current = { name: child.name, blocks: [] }; sections.push(current); await blocks(child, current.blocks); }
    else { if (!current) { current = { name: '(top)', blocks: [] }; sections.push(current); } await blocks(child, current.blocks); }
  }
  result.push({ container: { id: d.id, name: d.name }, page: { id: page.id, name: page.name.trim() }, sections });
}
return result;
