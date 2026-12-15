import { defineMain } from '@storybook/react-vite/node';
import { fileURLToPath } from 'node:url';

// Stories live in sandbox/src; they import build/css/ and the fonts in the root
// node_modules/, so the dev server may read the whole project folder.
const projectDir = fileURLToPath(new URL('../..', import.meta.url));

export default defineMain({
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-designs',
    '@storybook/addon-vitest',
    'storybook-addon-pseudo-states',
  ],
  // Props tables come from Storybook 11's server-side docgen (features.docgenServer, the default):
  // it reads the TypeScript props, so variant unions list their Figma values. No docgen package needed.
  core: { disableWhatsNewNotifications: true },
  async viteFinal(config) {
    const { mergeConfig } = await import('vite');
    // Story files: append `__nlApply(meta);` (Figma link + known a11y rules; see meta-defaults.ts).
    const metaDefaults = fileURLToPath(new URL('./meta-defaults.ts', import.meta.url));
    const nlMetaDefaults = {
      name: 'nl-meta-defaults',
      enforce: 'post' as const,
      transform(code: string, id: string) {
        if (!id.endsWith('.stories.tsx') || !code.includes('const meta = preview.meta(')) return null;
        return `import { __nlApply } from ${JSON.stringify(metaDefaults)};\n${code}\n__nlApply(meta);\n`;
      },
    };
    return mergeConfig(config, { plugins: [nlMetaDefaults], server: { fs: { allow: [projectDir] } } });
  },
});
