// Checks tokens/ and the generated CSS. Run by `npm run tokens` after the build.
// Exit code 1 if any check fails.

import fs from 'node:fs';

const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const readCss = (f) => {
  const text = fs.readFileSync(f, 'utf8');
  const decls = [...text.matchAll(/^\s*--([\w-]+):\s*(.+?);/gm)].map((m) => [m[1], m[2].trim()]);
  return { decls, map: new Map(decls), text };
};

// Flatten a DTCG tree into [{ path, token }].
function flatten(obj, prefix = []) {
  const out = [];
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) out.push({ path: [...prefix, k].join('.'), token: v });
    else if (v && typeof v === 'object') out.push(...flatten(v, [...prefix, k]));
  }
  return out;
}

const files = {
  primitives: flatten(readJson('tokens/primitives.json')),
  light: flatten(readJson('tokens/semantic.light.json')),
  dark: flatten(readJson('tokens/semantic.dark.json')),
  components: flatten(readJson('tokens/components.json')),
};
const css = { light: readCss('build/css/tokens.css'), dark: readCss('build/css/tokens.dark.css') };

const results = [];
const check = (name, problems) => results.push({ name, problems });

const cssName = (t) => /^var\(--(.+)\)$/.exec(t.$extensions?.['com.figma']?.codeSyntax?.WEB ?? '')?.[1];
const kebab = (seg) => seg.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

// 1. Counts
const counts = Object.fromEntries(Object.entries(files).map(([k, v]) => [k, v.length]));
const want = { primitives: 192, light: 156, dark: 156, components: 120 };
check(
  'Token counts (192 / 156 / 156 / 120)',
  Object.entries(want).filter(([k, n]) => counts[k] !== n).map(([k, n]) => `${k}: ${counts[k]}, expected ${n}`),
);

// 2. Light and Dark have the same 156 names
const lightNames = new Set(files.light.map((x) => x.path));
const darkNames = new Set(files.dark.map((x) => x.path));
check('semantic.light.json and semantic.dark.json have the same names', [
  ...[...lightNames].filter((n) => !darkNames.has(n)).map((n) => `only in Light: ${n}`),
  ...[...darkNames].filter((n) => !lightNames.has(n)).map((n) => `only in Dark: ${n}`),
]);

// 3. Every token has a WEB code syntax, and CSS names are unique
const allLight = [...files.primitives, ...files.light, ...files.components];
check('Every token has a WEB code syntax var(--nl-…)', allLight.concat(files.dark).filter((x) => !cssName(x.token)).map((x) => x.path));
const byCss = new Map();
for (const x of allLight) {
  const n = cssName(x.token);
  byCss.set(n, [...(byCss.get(n) ?? []), x.path]);
}
check('No two tokens share a CSS name', [...byCss].filter(([, p]) => p.length > 1).map(([n, p]) => `--${n}: ${p.join(', ')}`));

// 4. Generated CSS: one declaration per token, named from the WEB code syntax, no duplicates
const dupes = (decls) => decls.map(([n]) => n).filter((n, i, a) => a.indexOf(n) !== i);
check('tokens.css: 468 declarations, no duplicates', [
  ...(css.light.decls.length !== 468 ? [`${css.light.decls.length} declarations`] : []),
  ...dupes(css.light.decls).map((n) => `duplicate --${n}`),
]);
check('tokens.dark.css: 156 declarations, no duplicates', [
  ...(css.dark.decls.length !== 156 ? [`${css.dark.decls.length} declarations`] : []),
  ...dupes(css.dark.decls).map((n) => `duplicate --${n}`),
]);
check('CSS names equal the WEB code syntax', [
  ...allLight.filter((x) => !css.light.map.has(cssName(x.token))).map((x) => `${x.path}: --${cssName(x.token)} missing in tokens.css`),
  ...files.dark.filter((x) => !css.dark.map.has(cssName(x.token))).map((x) => `${x.path}: --${cssName(x.token)} missing in tokens.dark.css`),
]);

// 5. Values: references stay var(--target); raw values are copied as they are
const pathIndex = new Map(allLight.map((x) => [x.path, x.token]));
function expectedCss(token) {
  const v = token.$value;
  const ref = typeof v === 'string' && /^\{(.+)\}$/.exec(v);
  if (ref) {
    const target = pathIndex.get(ref[1]);
    return target ? `var(--${cssName(target)})` : `BROKEN REFERENCE ${v}`;
  }
  if (token.$type === 'fontFamily') return /\s/.test(v) ? `'${v}'` : String(v);
  return String(v);
}
const valueProblems = (list, cssFile, label) =>
  list
    .map((x) => [x.path, expectedCss(x.token), cssFile.map.get(cssName(x.token))])
    .filter(([, exp, got]) => exp !== got)
    .map(([p, exp, got]) => `${label} ${p}: expected ${exp}, got ${got}`);
check('Links kept as var() → var(), raw values unchanged', [
  ...valueProblems(allLight, css.light, 'Light'),
  ...valueProblems(files.dark, css.dark, 'Dark'),
]);
// icon/strokeWidth is a typed 1 in Figma: no primitive holds an icon stroke (F186).
const RAW_OK = new Set(['icon.strokeWidth']);
const copied = [...files.light, ...files.dark, ...files.components].filter((x) => !/^\{.+\}$/.test(x.token.$value) && !RAW_OK.has(x.path));
check('Semantic and Component tokens are all links (no copied values; exception: icon.strokeWidth)', copied.map((x) => x.path));

// 6. Every var() used in either file is defined
const defined = new Set([...css.light.map.keys(), ...css.dark.map.keys()]);
const used = [...(css.light.text + css.dark.text).matchAll(/var\(--([\w-]+)\)/g)].map((m) => m[1]);
check('Every var(--…) used is defined', [...new Set(used.filter((n) => !defined.has(n)))].map((n) => `--${n}`));

// Report
let failed = 0;
console.log('\nToken checks');
for (const { name, problems } of results) {
  const ok = problems.length === 0;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  for (const p of problems.slice(0, 20)) console.log(`        ${p}`);
  if (problems.length > 20) console.log(`        … ${problems.length - 20} more`);
}

// Information, not a failure: WEB code syntax that differs from the Figma name
const mismatch = [...files.primitives, ...files.light, ...files.components].filter((x) => {
  const name = x.token.$extensions['com.figma'].name;
  return cssName(x.token) !== `nl-${name.split('/').map(kebab).join('-')}`;
});
console.log(`\nWEB code syntax that differs from the Figma name (${mismatch.length}), listed, not fixed:`);
for (const x of mismatch) console.log(`  - ${x.token.$extensions['com.figma'].collection}:${x.token.$extensions['com.figma'].name} → --${cssName(x.token)}`);

// Spot check: resolve a few tokens down to their raw value
const resolve = (token, idx) => {
  let t = token;
  for (let i = 0; i < 10; i++) {
    const ref = /^\{(.+)\}$/.exec(t.$value);
    if (!ref) return t.$value;
    t = idx.get(ref[1]);
  }
  return 'too deep';
};
const darkIndex = new Map([...files.primitives, ...files.dark, ...files.components].map((x) => [x.path, x.token]));
console.log('\nSpot check (resolved values, Light / Dark):');
for (const p of ['bg.page', 'text.primary', 'border.focus', 'radius.full', 'notificationItem.iconBg.info', 'menuItem.minHeight.md']) {
  const l = pathIndex.get(p);
  const d = darkIndex.get(p);
  console.log(`  ${p}: ${resolve(l, pathIndex)} / ${d ? resolve(d, darkIndex) : '—'}`);
}

console.log(failed ? `\n${failed} check(s) failed.` : '\nAll checks passed.');
process.exit(failed ? 1 : 0);
