import { Tag } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Core/Tag',
  component: Tag,
  args: { children: 'rust', href: '#rust' },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Link: Story = {};
export const WithCount: Story = { args: { count: 12 } };
export const Active: Story = { args: { active: true, count: 4, children: 'data-structures' } };

export const FilterChips: Story = {
  render: () => {
    const onClick = fn();
    return (
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Tag as="button" active onClick={onClick}>
          all
        </Tag>
        <Tag as="button" onClick={onClick} count={7}>
          perf
        </Tag>
        <Tag as="button" size="sm" onClick={onClick}>
          wasm
        </Tag>
        <Tag as="span">static</Tag>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('button')).toHaveLength(3);
  },
};
