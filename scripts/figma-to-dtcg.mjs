// Converts a raw read of the Figma variables into W3C DTCG token files.
// Usage: node scripts/figma-to-dtcg.mjs <raw-dir> [out-dir=tokens]
// <raw-dir> holds primitives.json, semantic.json and component.json, each
// { collection, modes, vars: [{ n, t, d, w, s, id, v: { <mode>: value | { ref } } }] }
// as returned by the read-only use_figma export script.

import fs from 'node:fs';
import path from 'node:path';

const [rawDir, outDir = 'tokens'] = process.argv.slice(2);
if (!rawDir) {
  console.error('Usage: node scripts/figma-to-dtcg.mjs <raw-dir> [out-dir]');
  process.exit(1);
}

// Token paths that can't follow the Figma name, because two collections share it.
// Primitives radius/full collides with Semantic radius/full (decision D1, 12 Dec).
// The CSS name still comes from the WEB code syntax: --nl-radius-full-primitive.
const PATH_OVERRIDES = {
  'Primitives:radius/full': ['radius', 'fullPrimitive'],
};

const read = (f) => JSON.parse(fs.readFileSync(path.join(rawDir, f), 'utf8'));
const raw = {
  Primitives: read('primitives.json'),
  Semantic: read('semantic.json'),
  Component: read('component.json'),
};

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const kebab = (seg) => seg.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const expectedWeb = (name) => `var(--nl-${name.split('/').map(kebab).join('-')})`;
const pathOf = (collection, name) => PATH_OVERRIDES[`${collection}:${name}`] ?? name.split('/');

const report = { counts: {}, webMismatch: [], noWeb: [], unknownType: [], entityDecoded: [] };

function typeOf(t, name) {
  if (t === 'COLOR') return 'color';
  // Lucide's strokeWidth is a unitless number.
  if (name === 'icon/strokeWidth') return 'number';
  if (t === 'FLOAT') return name.startsWith('font/weight/') ? 'fontWeight' : 'dimension';
  if (t === 'STRING') return name.startsWith('font/family/') ? 'fontFamily' : 'string';
  report.unknownType.push(`${name} (${t})`);
  return 'string';
}

function valueOf(v, type) {
  if (v && typeof v === 'object' && 'ref' in v) {
    const i = v.ref.indexOf(':');
    const col = v.ref.slice(0, i);
    if (col === 'EXTERNAL') throw new Error(`Alias to a non-local variable: ${v.ref}`);
    return `{${pathOf(col, v.ref.slice(i + 1)).join('.')}}`;
  }
  if (type === 'dimension') return `${v}px`;
  return v;
}

function setDeep(root, keys, token, where) {
  let node = root;
  for (const k of keys.slice(0, -1)) {
    if (node[k] && '$value' in node[k]) throw new Error(`${where}: ${keys.join('.')} sits under a token`);
    node = node[k] ??= {};
  }
  const last = keys.at(-1);
  if (node[last]) throw new Error(`${where}: ${keys.join('.')} is already defined`);
  node[last] = token;
}

function build(collection, mode) {
  const out = {};
  for (const v of raw[collection].vars) {
    const $type = typeOf(v.t, v.n);
    const token = { $type, $value: valueOf(v.v[mode], $type) };
    if (v.d) {
      token.$description = decode(v.d);
      if (token.$description !== v.d) report.entityDecoded.push(v.n);
    }
    token.$extensions = {
      'com.figma': { collection, name: v.n, id: v.id, codeSyntax: { WEB: v.w }, scopes: v.s },
    };
    setDeep(out, pathOf(collection, v.n), token, `${collection}/${mode}`);
  }
  return out;
}

// Names must be unique across the files Style Dictionary merges.
const seen = new Map();
for (const col of ['Primitives', 'Semantic', 'Component']) {
  for (const v of raw[col].vars) {
    const key = pathOf(col, v.n).join('.');
    if (seen.has(key)) throw new Error(`Path ${key} is used by ${seen.get(key)} and ${col}:${v.n}`);
    seen.set(key, `${col}:${v.n}`);
    if (!v.w) report.noWeb.push(`${col}:${v.n}`);
    else if (v.w !== expectedWeb(v.n)) report.webMismatch.push(`${col}:${v.n} → ${v.w} (from the name: ${expectedWeb(v.n)})`);
  }
  report.counts[col] = raw[col].vars.length;
}

const files = {
  'primitives.json': build('Primitives', 'Value'),
  'semantic.light.json': build('Semantic', 'Light'),
  'semantic.dark.json': build('Semantic', 'Dark'),
  'components.json': build('Component', 'Value'),
};

fs.mkdirSync(outDir, { recursive: true });
for (const [f, obj] of Object.entries(files)) {
  fs.writeFileSync(path.join(outDir, f), JSON.stringify(obj, null, 2) + '\n');
}

console.log('Variables:', report.counts);
console.log('Written:', Object.keys(files).map((f) => path.join(outDir, f)).join(', '));
console.log(`WEB code syntax that differs from the name (${report.webMismatch.length}):`);
for (const m of report.webMismatch) console.log('  - ' + m);
if (report.noWeb.length) console.log('No WEB code syntax:', report.noWeb);
if (report.unknownType.length) console.log('Unknown types (written as string):', report.unknownType);
const decoded = [...new Set(report.entityDecoded)];
if (decoded.length) console.log(`Descriptions with HTML entities decoded (${decoded.length}):`, decoded.join(', '));
