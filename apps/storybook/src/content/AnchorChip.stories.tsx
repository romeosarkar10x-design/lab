import { AnchorChip } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Content/AnchorChip',
  component: AnchorChip,
  args: { kind: 'lines', label: 'rope.ts · L8–L11', quote: 'if (i < r.weight) {' },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof AnchorChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CodeLines: Story = {};
export const TextHighlight: Story = {
  args: { kind: 'text', label: '§ why a rope?', quote: 'strings are immutable' },
};
export const Heading: Story = {
  args: { kind: 'heading', label: '§ complexity', quote: undefined },
};

/** With `onClick` the chip becomes a keyboard-operable button. */
export const Jumpable: Story = {
  args: { onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const chip = canvas.getByRole('button');
    chip.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Removable: Story = {
  args: { onRemove: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove reference' }));
    await expect(args.onRemove).toHaveBeenCalledOnce();
  },
};
