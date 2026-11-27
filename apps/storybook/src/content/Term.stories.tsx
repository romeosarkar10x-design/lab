import { Term } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Content/Term',
  component: Term,
  args: {
    term: 'rope',
    def: 'A balanced binary tree whose leaves hold short strings; supports O(log n) insert and split.',
    href: '#glossary-rope',
  },
} satisfies Meta<typeof Term>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InSentence: Story = {
  render: (args) => (
    <p style={{ maxWidth: 520, paddingTop: 120 }}>
      Editors like Xi store the document as a <Term {...args} /> instead of a flat string.
    </p>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('rope', { selector: '.r10-term-w' })).toHaveAccessibleDescription(
      /balanced binary tree/,
    );
  },
};

export const CustomLabel: Story = {
  render: (args) => (
    <p style={{ paddingTop: 120 }}>
      We benchmarked{' '}
      <Term term="rope" def={args.def}>
        ropes
      </Term>{' '}
      heavily.
    </p>
  ),
};
