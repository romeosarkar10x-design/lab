import type { StorybookConfig } from '@storybook/react-vite';

const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    '@storybook/addon-vitest',
  ],
  framework: { name: '@storybook/react-vite', options: {} },
  typescript: {
    // Full TS checker: renders discriminated unions & branded types faithfully in ArgTypes.
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => prop.parent?.fileName.includes('node_modules') !== true,
    },
  },
  core: { disableTelemetry: true },
} satisfies StorybookConfig;

export default config;
