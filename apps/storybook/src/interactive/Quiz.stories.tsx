import { parseWith, Quiz, quizSchema } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Interactive/Quiz',
  component: Quiz,
  args: {
    question: 'What is the cost of indexing into a balanced rope of n characters?',
    options: [
      { label: 'O(1)', why: 'That is a flat array; a rope must walk the tree.' },
      { label: 'O(log n)', correct: true, why: 'Each step descends one level using node weights.' },
      { label: 'O(n)', why: 'Only for a degenerate (linked-list shaped) rope.' },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}>{Story()}</div>],
} satisfies Meta<typeof Quiz>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /O\(n\)/ }));
    await expect(canvas.getByText('not quite')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'try again' }));
    await userEvent.click(canvas.getByRole('button', { name: /O\(log n\)/ }));
    await expect(canvas.getByText('correct')).toBeInTheDocument();
  },
};

export const KeyboardAnswer: Story = {
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('toolbar').focus();
    await userEvent.keyboard('2');
    await expect(canvas.getByText('correct')).toBeInTheDocument();
  },
};

/** `quizSchema` enforces exactly one correct option for quizzes loaded from content files. */
export const SchemaRejectsTwoAnswers: Story = {
  render: () =>
    parseWith(quizSchema, {
      question: 'pick',
      options: [
        { label: 'a', correct: true },
        { label: 'b', correct: true },
      ],
    }).match(
      (q) => <Quiz question={q.question} options={q.options} />,
      (e) => <p role="alert">{e.issues[0]?.message}</p>,
    ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('exactly one option must be correct');
  },
};
