// Every Figma variant must exist in code: each sandbox/src/components/<Name>/<Name>.variants.ts
// lists its set's Figma variants (without dir). Compares the count and names with the Figma snapshot.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const snapshot = new Map();
// The 88 sets, plus helper sets from other pages (FeaturedIcon, Logo …).
const lines = ['docs/figma/component-sets.txt', 'docs/figma/data-display-sets.txt'].flatMap((f) => fs.readFileSync(f, 'utf8').split('\n'));
for (const line of lines) {
  if (!line || line.startsWith('#')) continue;
  const [, name, , variants, props] = line.split('|');
  snapshot.set(name, { variants: Number(variants), hasDir: /\bdir=\[/.test(props) });
}

const dir = 'sandbox/src/components';
const files = fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith('.variants.ts'));
let failed = 0;
for (const f of files) {
  const mod = await import(pathToFileURL(path.resolve(dir, f)).href);
  const set = snapshot.get(mod.figmaSet);
  if (!set) { console.log(`FAIL  ${f}: figmaSet "${mod.figmaSet}" is not in the Figma snapshot`); failed++; continue; }
  const expected = set.hasDir ? set.variants / 2 : set.variants;
  const names = mod.figmaVariants.map((v) => v.name);
  const unique = new Set(names).size;
  const ok = names.length === expected && unique === names.length;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${mod.figmaSet}: ${names.length} variants in code (${unique} unique), Figma ${set.variants}${set.hasDir ? ' / 2 (dir)' : ''} = ${expected}`);
}
console.log(`Variant coverage: ${files.length} component(s) checked.`);
process.exit(failed ? 1 : 0);
