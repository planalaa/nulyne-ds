import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonDesigns from '@storybook/addon-designs';
import addonPseudoStates from 'storybook-addon-pseudo-states';
import { DocsPage } from './DocsPage';
import { useLayoutEffect } from 'react';

// Same base as the sandbox app: the generated token CSS, fonts and no-token values.
import '../src/base';
import { IconDefaults } from '../src/IconDefaults';

const preview = definePreview({
  addons: [addonDocs(), addonA11y(), addonDesigns(), addonPseudoStates()],
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Light or Dark (data-theme on <html>)',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    dir: {
      description: 'Text direction (dir on <html>)',
      toolbar: {
        title: 'Direction',
        icon: 'transfer',
        items: [
          { value: 'ltr', title: 'LTR' },
          { value: 'rtl', title: 'RTL' },
        ],
        dynamicTitle: true,
      },
    },
  },
  // test:a11y runs twice: Light / LTR, then Dark / RTL (VITE_A11Y_MODE=dark-rtl).
  initialGlobals: import.meta.env.VITE_A11Y_MODE === 'dark-rtl' ? { theme: 'dark', dir: 'rtl' } : { theme: 'light', dir: 'ltr' },
  decorators: [
    (Story, context) => {
      const { theme, dir } = context.globals as { theme: string; dir: string };
      useLayoutEffect(() => {
        const html = document.documentElement;
        html.dataset.theme = theme;
        html.dir = dir;
        html.lang = dir === 'rtl' ? 'ar' : 'en';
      }, [theme, dir]);
      return (
        <IconDefaults>
          <Story />
        </IconDefaults>
      );
    },
  ],
  parameters: {
    // Fail accessibility tests on violations when a test runner is used; the panel shows them meanwhile.
    a11y: { test: 'error' },
    layout: 'padded',
    // Every component's Docs page: generated Figma docs text, then stories, code and props table.
    docs: { page: DocsPage },
  },
});

export default preview;
