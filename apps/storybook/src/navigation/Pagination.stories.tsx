import { Pagination } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  decorators: [(Story) => <div style={{ maxWidth: 720 }}>{Story()}</div>],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

const prev = { title: 'Gap buffers are underrated', href: '#gap' };
const next = { title: 'Piece tables and VS Code', href: '#piece' };

export const Both: Story = {
  args: { prev, next },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /next/ })).toHaveAttribute('rel', 'next');
  },
};
export const FirstPost: Story = { args: { next } };
export const LatestPost: Story = { args: { prev } };
