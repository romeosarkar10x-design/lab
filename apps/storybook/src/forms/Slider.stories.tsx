import { Slider } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, fn } from 'storybook/test';

const meta = {
  title: 'Forms/Slider',
  component: Slider,
  args: { label: 'chunk size', min: 16, max: 1024, step: 16, defaultValue: 256, onChange: fn() },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { format: (v) => `${String(v)} B` },
  play: async ({ canvas, args }) => {
    const range = canvas.getByRole('slider', { name: 'chunk size' });
    // user-event doesn't step range inputs with arrow keys; drive the value directly.
    await fireEvent.change(range, { target: { value: '272' } });
    await expect(args.onChange).toHaveBeenLastCalledWith(272);
    await expect(canvas.getByText('272 B')).toBeInTheDocument();
  },
};

export const WithMarks: Story = {
  args: {
    label: 'load factor',
    min: 0,
    max: 1,
    step: 0.05,
    defaultValue: 0.75,
    marks: ['0', '0.5', '1'],
  },
};
