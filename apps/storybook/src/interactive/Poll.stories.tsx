import { Poll, type PollSingleProps } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Interactive/Poll',
  component: Poll,
  args: {
    question: 'What does your editor use?',
    options: [
      { label: 'rope', votes: 14 },
      { label: 'piece table', votes: 9 },
      { label: 'gap buffer', votes: 6 },
      { label: 'just a string', votes: 3 },
    ],
    closes: 'closes in 3 days',
    onVote: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: 480 }}>{Story()}</div>],
} satisfies Meta<PollSingleProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('radio', { name: /piece table/ }));
    await expect(args.onVote).toHaveBeenLastCalledWith([1]);
    await expect(canvas.getByText('33 votes')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'retract' }));
    await expect(args.onVote).toHaveBeenLastCalledWith([]);
  },
};

export const AlreadyVoted: Story = { args: { defaultVote: 0 } };

export const Multi: Story = {
  render: (args) => (
    <Poll question={args.question} options={args.options} multi defaultVote={[0, 2]} />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('checkbox', { checked: true })).toHaveLength(2);
  },
};

export const Compact: Story = { args: { compact: true } };
