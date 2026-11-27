import { CommitBadge } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Navigation/CommitBadge',
  component: CommitBadge,
  args: { version: 'v2.3.1', sha: '4a9f2c1' },
} satisfies Meta<typeof CommitBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Static: Story = {};
export const Passing: Story = { args: { status: 'ok' } };
export const Building: Story = { args: { status: 'building' } };
export const Failed: Story = { args: { status: 'failed' } };

export const AsLink: Story = {
  args: { href: 'https://github.com/romeosarkar10x/lab/commit/4a9f2c1', status: 'ok' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link')).toHaveAttribute('title', 'commit 4a9f2c1');
  },
};
