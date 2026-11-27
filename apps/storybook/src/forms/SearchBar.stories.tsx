import { SearchBar, type SearchBarTriggerProps } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';

/** Typed against trigger-mode props; the live mode is shown via `render`. */
const meta = {
  title: 'Forms/SearchBar',
  component: SearchBar,
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<SearchBarTriggerProps>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default: a button that opens a command palette. */
export const Trigger: Story = {
  args: { onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /search the lab/i }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Open: Story = { args: { open: true } };
export const NoShortcut: Story = { args: { shortcut: '' } };

/** Passing `value` + `onChange` switches the type to a live input. */
export const Live: Story = {
  render: function Render() {
    const [q, setQ] = useState('');
    return (
      <SearchBar
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
        }}
        placeholder="filter posts…"
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole('searchbox', { name: 'filter posts…' });
    await userEvent.type(box, 'rope');
    await expect(box).toHaveValue('rope');
  },
};
