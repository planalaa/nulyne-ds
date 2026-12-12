import { defineMain } from '@storybook/react-vite/node';
import { fileURLToPath } from 'node:url';

// Stories live in sandbox/src; they import build/css/ and the fonts in the root
// node_modules/, so the dev server may read the whole project folder.
const projectDir = fileURLToPath(new URL('../..', import.meta.url));

export default defineMain({
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y', 'storybook-addon-pseudo-states'],
  async viteFinal(config) {
    const { mergeConfig } = await import('vite');
    return mergeConfig(config, { server: { fs: { allow: [projectDir] } } });
  },
});
