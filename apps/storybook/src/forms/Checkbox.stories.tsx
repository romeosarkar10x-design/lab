import { Checkbox } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  args: { label: 'benchmark the rope against a gap buffer', onChange: fn() },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Uncontrolled: Story = {
  play: async ({ canvas, userEvent, args }) => {
    // The native input is visually hidden; users click the label.
    const box = canvas.getByRole('checkbox');
    const label = canvas.getByText(/benchmark the rope/);
    await userEvent.click(label);
    await expect(box).toBeChecked();
    await expect(args.onChange).toHaveBeenLastCalledWith(true);
    await userEvent.click(label);
    await expect(box).not.toBeChecked();
  },
};

export const Checked: Story = { args: { defaultChecked: true } };
export const NoStrike: Story = { args: { defaultChecked: true, strike: false } };
export const Disabled: Story = { args: { disabled: true } };

export const Controlled: Story = {
  render: function Render(args) {
    const [on, setOn] = useState(false);
    return (
      <div style={{ display: 'grid', gap: 8 }}>
        <Checkbox {...args} checked={on} onChange={setOn} />
        <code>checked = {String(on)}</code>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(/benchmark the rope/));
    await expect(canvas.getByText('checked = true')).toBeInTheDocument();
  },
};
