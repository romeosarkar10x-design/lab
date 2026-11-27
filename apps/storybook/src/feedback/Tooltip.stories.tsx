import { IconButton, Tooltip } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Feedback/Tooltip',
  component: Tooltip,
  args: { label: 'Search', shortcut: '⌘K', children: <IconButton icon="search" label="Search" /> },
  decorators: [(Story) => <div style={{ padding: '56px 80px' }}>{Story()}</div>],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Top: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tooltip', { hidden: true })).toHaveTextContent('Search⌘K');
  },
};
export const Bottom: Story = { args: { side: 'bottom' } };
