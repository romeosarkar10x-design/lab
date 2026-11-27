import { TreeNav, type TreeNode } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const items: readonly TreeNode[] = [
  {
    id: 'ds',
    label: 'data-structures',
    meta: '9',
    children: [
      {
        id: 'text',
        label: 'text',
        children: [
          { id: 'rope', label: 'ropes, from scratch', href: '#rope' },
          { id: 'gap', label: 'gap buffers', href: '#gap' },
          {
            id: 'piece',
            label: 'piece tables',
            children: [
              { id: 'piece-1', label: 'part 1' },
              { id: 'piece-2', label: 'part 2' },
            ],
          },
        ],
      },
      { id: 'hash', label: 'hash maps', href: '#hash' },
    ],
  },
  {
    id: 'notes',
    label: 'notes',
    defaultOpen: true,
    children: [{ id: 'n1', label: 'reading list', icon: 'book-open' }],
  },
];

const meta = {
  title: 'Navigation/TreeNav',
  component: TreeNav,
  args: { items, onNavigate: fn() },
  decorators: [(Story) => <div style={{ width: 280 }}>{Story()}</div>],
} satisfies Meta<typeof TreeNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ActiveExpanded: Story = {
  args: { activeId: 'rope' },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('link', { name: 'ropes, from scratch' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await userEvent.click(canvas.getByRole('link', { name: 'gap buffers' }));
    await expect(args.onNavigate).toHaveBeenCalledWith(expect.objectContaining({ id: 'gap' }));
  },
};

/** Depth capped at 2: "piece tables" lives at depth 3 so its parent shows a count instead. */
export const DepthCapped: Story = { args: { maxDepth: 2, activeId: 'text' } };

export const Collapsed: Story = {
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Expand data-structures' });
    await userEvent.click(toggle);
    await expect(canvas.getByRole('button', { name: 'Collapse data-structures' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  },
};
