import { ContextMenu, type ContextMenuItem } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';

const onCopy = fn();
const onQuote = fn();

const items: readonly ContextMenuItem[] = [
  { heading: 'selection' },
  { label: 'Copy link to lines', icon: 'link', shortcut: 'Cmd+L', onSelect: onCopy },
  { label: 'Quote in comment', icon: 'quote', hint: 'giscus', onSelect: onQuote },
  'divider',
  { label: 'Highlight', icon: 'highlight', disabled: true },
  { label: 'Copy code', icon: 'copy', shortcut: 'Cmd+C' },
];

const meta = {
  title: 'Feedback/ContextMenu',
  component: ContextMenu,
  args: {
    x: 24,
    y: 24,
    items,
    context: { icon: 'code', label: 'rope.ts · L8–L11', quote: 'if (i < r.weight) {' },
    footer: 'right-click anywhere in a post',
    onClose: fn(),
  },
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ height: 360 }}>{Story()}</div>],
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('menu')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await expect(onQuote).toHaveBeenCalledOnce();
    await expect(args.onClose).toHaveBeenCalled();
  },
};

export const Escape: Story = {
  play: async ({ userEvent, args }) => {
    await userEvent.keyboard('{Escape}');
    await expect(args.onClose).toHaveBeenCalled();
  },
};

/** Right-click the area to open the menu at the pointer. */
export const OnRightClick: Story = {
  render: function Render(args) {
    const [at, setAt] = useState<{ x: number; y: number } | null>(null);
    return (
      // Pointer-only demo surface: the menu itself is fully keyboard operable.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
      <section
        aria-label="Right-click area"
        onContextMenu={(e) => {
          e.preventDefault();
          setAt({ x: e.clientX, y: e.clientY });
        }}
        style={{
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          border: '1px dashed var(--border-strong)',
        }}
      >
        <p>right-click me</p>
        {at !== null && (
          <ContextMenu
            {...args}
            x={at.x}
            y={at.y}
            onClose={() => {
              setAt(null);
            }}
          />
        )}
      </section>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({ keys: '[MouseRight]', target: canvas.getByText('right-click me') });
    await expect(canvas.getByRole('menu')).toBeInTheDocument();
  },
};
