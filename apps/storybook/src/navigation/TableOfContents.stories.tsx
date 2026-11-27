import { TableOfContents } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';

const items = [
  { id: 'why', label: 'Why a rope?' },
  { id: 'shape', label: 'The shape of the tree' },
  { id: 'weights', label: 'Weights', depth: 3 },
  { id: 'split', label: 'Split & concat' },
  { id: 'bench', label: 'Benchmarks' },
] as const;

const meta = {
  title: 'Navigation/TableOfContents',
  component: TableOfContents,
  args: { items, onSelect: fn() },
} satisfies Meta<typeof TableOfContents>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Controlled: Story = { args: { activeId: 'weights' } };

/** Built-in scroll-spy over a scroll container. */
export const ScrollSpy: Story = {
  render: function Render(args) {
    const [box, setBox] = useState<HTMLDivElement | null>(null);
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: 24, height: 320 }}>
        {/* Scrollable regions must be keyboard-reachable (axe: scrollable-region-focusable). */}
        <div
          ref={setBox}
          role="region"
          aria-label="Article"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          style={{ overflow: 'auto', paddingRight: 8 }}
        >
          {items.map((it) => (
            <section key={it.id} style={{ minHeight: 260 }}>
              <h2 id={it.id}>{it.label}</h2>
              <p>Body text for {it.label.toLowerCase()}.</p>
            </section>
          ))}
        </div>
        {box !== null && <TableOfContents {...args} scrollContainer={box} offset={8} />}
      </div>
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole('link', { name: 'Benchmarks' }));
    await expect(args.onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'bench' }));
    await expect(canvas.getByRole('link', { name: 'Benchmarks' })).toHaveAttribute(
      'aria-current',
      'location',
    );
  },
};

export const Untitled: Story = { args: { title: null, activeId: 'why' } };
