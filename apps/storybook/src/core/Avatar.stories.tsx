import { Avatar } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Core/Avatar',
  component: Avatar,
  args: { name: 'Romeo Sarkar', size: 40 },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('RS')).toBeInTheDocument();
  },
};
export const Ring: Story = { args: { ring: true } };
export const Square: Story = { args: { square: true, name: 'lab bot' } };

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {[24, 32, 40, 56].map((s) => (
        <Avatar key={s} {...args} size={s} />
      ))}
    </div>
  ),
};
