import { DiffView } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { AFTER, BEFORE } from '../fixtures.ts';

const meta = {
  title: 'Interactive/DiffView',
  component: DiffView,
  args: { before: BEFORE, after: AFTER, filename: 'insert.ts', lang: 'ts' },
  decorators: [(Story) => <div style={{ maxWidth: 820 }}>{Story()}</div>],
} satisfies Meta<typeof DiffView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unified: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('+3')).toBeInTheDocument();
    await expect(canvas.getByText('−2')).toBeInTheDocument();
  },
};

export const Split: Story = {
  args: { mode: 'split' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /unified/ }));
    await expect(canvas.getByRole('button', { name: /unified/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  },
};
