import { Breadcrumb } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Navigation/Breadcrumb',
  component: Breadcrumb,
  args: {
    items: [
      { label: 'lab', href: '#', icon: 'terminal' },
      { label: 'data-structures', href: '#ds' },
      { label: 'ropes, from scratch' },
    ],
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(2);
    await expect(canvas.getByText('ropes, from scratch')).toHaveAttribute('aria-current', 'page');
  },
};

export const SingleItem: Story = { args: { items: [{ label: 'home' }] } };
