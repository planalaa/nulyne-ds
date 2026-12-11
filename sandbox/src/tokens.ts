// Reads token names, values and descriptions straight from the generated CSS,
// so the page never keeps its own copy of the token list.
import lightCss from '../../build/css/tokens.css?raw';
import darkCss from '../../build/css/tokens.dark.css?raw';
import noTokenCss from './no-token.css?raw';

export type Decl = { name: string; value: string; note: string };
export type Theme = 'light' | 'dark';

function parse(css: string): Map<string, Decl> {
  const out = new Map<string, Decl>();
  const re = /--([\w-]+):\s*([^;]+);[ \t]*(?:\/\*\*?([\s\S]*?)\*\/)?/g;
  for (const m of css.matchAll(re)) {
    const note = (m[3] ?? '').replace(/\n\s*\*?/g, ' ').replace(/\s+/g, ' ').trim();
    out.set(m[1], { name: m[1], value: m[2].trim(), note });
  }
  return out;
}

export const light = parse(lightCss);
export const dark = parse(darkCss);
export const noToken = [...parse(noTokenCss).values()];

/** The Semantic tokens are exactly the ones repeated in tokens.dark.css. */
export const semanticNames = [...dark.keys()];

/** --a → var(--b) → var(--c) → raw value, for the given theme. */
export function chain(name: string, theme: Theme): string[] {
  const steps: string[] = [];
  let current = name;
  for (let i = 0; i < 10; i++) {
    const decl = (theme === 'dark' && dark.get(current)) || light.get(current);
    if (!decl) {
      steps.push(`--${current}: (not defined)`);
      break;
    }
    steps.push(`--${current}: ${decl.value}`);
    const next = /^var\(--([\w-]+)\)$/.exec(decl.value);
    if (!next) break;
    current = next[1];
  }
  return steps;
}

export const px = (value: string) => parseFloat(value) || 0;
