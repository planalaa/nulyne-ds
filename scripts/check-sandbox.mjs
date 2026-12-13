// Checks that the sandbox uses only token names: no raw colours, lengths or font
// names outside sandbox/src/no-token.css, and every var(--…) it uses exists.
// Run by `npm run sandbox:check`.

import fs from 'node:fs';
import path from 'node:path';

const SRC = 'sandbox/src';
const NO_TOKEN = 'no-token.css';

const defined = (file) => new Set([...fs.readFileSync(file, 'utf8').matchAll(/--([\w-]+):/g)].map((m) => m[1]));
const tokens = defined('build/css/tokens.css');
const sandboxVars = defined(path.join(SRC, NO_TOKEN));

const problems = [];
// Every .css / .ts / .tsx under sandbox/src (components and stories included), except no-token.css.
const files = fs
  .readdirSync(SRC, { recursive: true })
  .map(String)
  .filter((f) => /\.(css|tsx?)$/.test(f) && path.basename(f) !== NO_TOKEN);

for (const f of files) {
  const file = path.join(SRC, f);
  const raw = fs.readFileSync(file, 'utf8');
  const text = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

  // Names used: var(--x) anywhere, and 'nl-…' string literals in TS/TSX (class names excepted).
  const used = [
    ...[...text.matchAll(/var\(--([\w-]+)\)/g)].map((m) => m[1]),
    // 'nl-…' string literals are token names only on the sandbox pages (App, tokens); in components they are class names.
    ...(f.endsWith('.css') || f.startsWith('components') || f.startsWith('patterns') ? [] : [...text.matchAll(/(className=)?['"`](nl-[a-z0-9-]+[a-z0-9])['"`]/g)].filter((m) => !m[1]).map((m) => m[2])),
  ];
  for (const n of new Set(used)) {
    if (n.startsWith('nl-') && !tokens.has(n)) problems.push(`${file}: --${n} is not in build/css/tokens.css`);
    else if (n.startsWith('sandbox-') && !sandboxVars.has(n)) problems.push(`${file}: --${n} is not in ${NO_TOKEN}`);
    else if (n.startsWith('_')) continue; // component-local custom property (--_bg …); its value is scanned like any other line
    else if (!n.startsWith('nl-') && !n.startsWith('sandbox-')) problems.push(`${file}: --${n} is neither a token nor a no-token value`);
  }

  // Raw values: strip comments, var(…) and import lines, then look for colours, lengths and font names.
  const stripped = text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/^import .*$/gm, '')
    .replace(/var\(--[\w-]+\)/g, '');
  const lines = stripped.split('\n');
  lines.forEach((line, i) => {
    const hits = [
      ...line.matchAll(/#[0-9a-fA-F]{3,8}\b/g),
      ...line.matchAll(/\b\d*\.?\d+(px|rem|em|vh|vw|ms|s)\b/g),
      ...line.matchAll(/\b(rgba?|hsla?|oklch)\(/g),
      ...line.matchAll(/\b(Poppins|IBM Plex|monospace|sans-serif|serif|Menlo|Arial|Helvetica)\b/g),
    ];
    for (const h of hits) problems.push(`${file}:${i + 1}: raw value "${h[0]}"`);
  });
}

console.log(`Sandbox check: ${files.length} files, ${tokens.size} tokens, ${sandboxVars.size} no-token values.`);
if (problems.length) {
  for (const p of problems) console.log('  FAIL ' + p);
  process.exit(1);
}
console.log('PASS  Only var(--nl-…) and the no-token values are used.');
