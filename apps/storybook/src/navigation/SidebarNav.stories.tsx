import { SidebarNav, type SidebarNavProps } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Navigation/SidebarNav',
  component: SidebarNav,
  args: {
    onNavigate: fn<NonNullable<SidebarNavProps['onNavigate']>>((_item, e) => {
      e.preventDefault();
    }),
    sections: [
      {
        label: 'explore',
        items: [
          { label: 'all posts', href: '#posts', icon: 'file-text', meta: '24' },
          { label: 'tags', href: '#tags', icon: 'tag' },
          { label: 'changelog', href: '#log', icon: 'git-commit' },
        ],
      },
      {
        label: 'series',
        count: 3,
        items: [
          { label: 'text editors', href: '#editors', active: true, meta: '6' },
          { label: 'allocators', href: '#alloc', meta: '4' },
          { label: 'wasm', href: '#wasm', meta: '2' },
        ],
      },
    ],
  },
  decorators: [(Story) => <div style={{ width: 260 }}>{Story()}</div>],
} satisfies Meta<typeof SidebarNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('link', { name: /text editors/ })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await userEvent.click(canvas.getByRole('link', { name: /allocators/ }));
    await expect(args.onNavigate).toHaveBeenCalledWith(
      expect.objectContaining({ label: 'allocators' }),
      expect.anything(),
    );
  },
};
