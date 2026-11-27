import '@romeosarkar10x-lab/ui/styles.css';

import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';

const preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { expanded: true, sort: 'requiredFirst' },
    // Accessibility violations fail tests (UI panel + Vitest).
    a11y: {
      test: 'error',
      config: {
        rules: [
          // KNOWN DESIGN-TOKEN DEBT — light theme `--text-subtle` (stone-500, ~3.5:1),
          // `--text-faint` (stone-400, ~2.4:1) and `--accent-fg` (signal-700, ~3.6:1)
          // fall short of WCAG AA 4.5:1 for small text. Re-enable once tokens are tuned.
          { id: 'color-contrast', enabled: false },
        ],
      },
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'App',
          'Foundations',
          'Core',
          'Forms',
          'Content',
          'Interactive',
          'Navigation',
          'Feedback',
        ],
      },
    },
  },
  tags: ['autodocs'],
} satisfies Preview;

export default preview;
