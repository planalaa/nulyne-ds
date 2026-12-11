// Builds CSS variables from tokens/ with Style Dictionary 4.
// Generated files: build/css/tokens.css (:root, Light) and build/css/tokens.dark.css ([data-theme="dark"]).
// Never edit build/css/ by hand: change tokens/ and run `npm run tokens`.

import StyleDictionary from 'style-dictionary';

// CSS name = the variable's WEB code syntax in Figma: var(--nl-bg-page) → nl-bg-page
// (css/variables adds the leading --).
StyleDictionary.registerTransform({
  name: 'name/nl-code-syntax',
  type: 'name',
  transform: (token) => {
    const web = token.$extensions?.['com.figma']?.codeSyntax?.WEB ?? '';
    const m = /^var\(--(.+)\)$/.exec(web);
    if (!m) throw new Error(`No WEB code syntax on ${token.path.join('.')}`);
    return m[1];
  },
});

// No build date in the header, so a rebuild with no token change gives no diff.
StyleDictionary.registerFileHeader({
  name: 'nl/header',
  fileHeader: () => [
    'Generated from tokens/ by `npm run tokens`. Do not edit by hand.',
    'Source: NuLyne Design System Figma variables (Primitives, Semantic, Component).',
  ],
});

const platform = (destination, selector, filter) => ({
  css: {
    transforms: ['name/nl-code-syntax', 'fontFamily/css'],
    buildPath: 'build/css/',
    files: [
      {
        destination,
        format: 'css/variables',
        ...(filter && { filter }),
        options: { selector, outputReferences: true, fileHeader: 'nl/header' },
      },
    ],
  },
});

// Light: every token (primitives, Semantic Light, components) in :root.
const light = new StyleDictionary({
  usesDtcg: true,
  source: ['tokens/primitives.json', 'tokens/semantic.light.json', 'tokens/components.json'],
  platforms: platform('tokens.css', ':root'),
});

// Dark: only the Semantic tokens, with their Dark values. They point to primitives
// defined in tokens.css; components need no Dark copy because they point to Semantic
// var()s. Style Dictionary warns about references to filtered-out tokens; that is
// intended here, so warnings are off for this build only. scripts/check-tokens.mjs
// checks that every var() in both files is defined.
const dark = new StyleDictionary({
  usesDtcg: true,
  log: { warnings: 'disabled' },
  source: ['tokens/primitives.json', 'tokens/semantic.dark.json', 'tokens/components.json'],
  platforms: platform('tokens.dark.css', '[data-theme="dark"]', (token) => token.filePath.endsWith('semantic.dark.json')),
});

await light.buildAllPlatforms();
await dark.buildAllPlatforms();
