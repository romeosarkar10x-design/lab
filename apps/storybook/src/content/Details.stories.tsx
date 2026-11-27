import { Details, Formula } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Content/Details',
  component: Details,
  args: {
    summary: 'Proof: split is O(log n)',
    meta: '2 min',
    children: (
      <p>
        Each recursive call descends one level of a balanced tree of height{' '}
        <Formula tex="\log_2 n" />.
      </p>
    ),
  },
} satisfies Meta<typeof Details>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {
  play: async ({ canvasElement, canvas, userEvent }) => {
    const details = canvasElement.querySelector('details');
    await expect(details).not.toHaveAttribute('open');
    await userEvent.click(canvas.getByText('Proof: split is O(log n)'));
    await expect(details).toHaveAttribute('open');
  },
};
export const Open: Story = { args: { defaultOpen: true } };
