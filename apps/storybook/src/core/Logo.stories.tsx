import { Logo } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Core/Logo',
  component: Logo,
  args: { size: 22 },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lockup: Story = {};
export const Large: Story = { args: { size: 40 } };
export const MarkOnly: Story = { args: { wordmark: false, size: 32 } };
