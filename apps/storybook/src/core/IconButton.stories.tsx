import { IconButton } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Core/IconButton',
  component: IconButton,
  args: { icon: 'search', label: 'Search', onClick: fn() },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const btn = canvas.getByRole('button', { name: 'Search' });
    await userEvent.click(btn);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
export const Outline: Story = { args: { variant: 'outline', icon: 'github', label: 'GitHub' } };
export const Active: Story = { args: { active: true, icon: 'maximize', label: 'Focus mode' } };

export const Toolbar: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 6 }}>
      <IconButton icon="search" label="Search" size="sm" />
      <IconButton icon="rss" label="RSS feed" />
      <IconButton icon="github" label="GitHub" variant="outline" size="lg" />
    </div>
  ),
};
