import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonPseudoStates from 'storybook-addon-pseudo-states';
import { useLayoutEffect } from 'react';

// Same base as the sandbox app: the generated token CSS, fonts and no-token values.
import '../src/base';

const preview = definePreview({
  addons: [addonA11y(), addonPseudoStates()],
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
  initialGlobals: { theme: 'light', dir: 'ltr' },
  decorators: [
    (Story, context) => {
      const { theme, dir } = context.globals as { theme: string; dir: string };
      useLayoutEffect(() => {
        const html = document.documentElement;
        html.dataset.theme = theme;
        html.dir = dir;
        html.lang = dir === 'rtl' ? 'ar' : 'en';
      }, [theme, dir]);
      return <Story />;
    },
  ],
  parameters: {
    // Fail accessibility tests on violations when a test runner is used; the panel shows them meanwhile.
    a11y: { test: 'error' },
    layout: 'padded',
  },
});

export default preview;
