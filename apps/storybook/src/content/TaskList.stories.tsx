import { TaskList } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Content/TaskList',
  component: TaskList,
  args: {
    title: 'rope v2',
    onChange: fn(),
    items: [
      { id: 'split', label: 'split in O(log n)', done: true },
      { id: 'concat', label: 'concat without rebalancing', done: true },
      { id: 'rebalance', label: 'rebalance on depth > 2·log n' },
      { id: 'fib', label: 'Fibonacci depth bound', indent: true, meta: 'paper §4' },
      { id: 'bench', label: 'benchmark vs gap buffer', meta: 'blocked' },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: 480 }}>{Story()}</div>],
} satisfies Meta<typeof TaskList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText('2/5')).toBeInTheDocument();
    await userEvent.click(canvas.getByText(/rebalance on depth/));
    await expect(canvas.getByText('3/5')).toBeInTheDocument();
    await expect(args.onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ rebalance: true }),
    );
  },
};

export const ReadOnly: Story = { args: { readOnly: true } };
