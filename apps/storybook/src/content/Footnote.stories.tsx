import { Footnote, FootnoteList } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Content/Footnote',
  component: Footnote,
  args: { n: 1, children: 'Boehm, Atkinson & Plass, “Ropes: an Alternative to Strings”, 1995.' },
} satisfies Meta<typeof Footnote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reference: Story = {
  render: (args) => (
    <p style={{ maxWidth: 560 }}>
      Ropes were popularised for text editors in the mid-nineties
      <Footnote {...args} />.
    </p>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: '[1]' })).toHaveAttribute('href', '#fn-1');
  },
};

export const WithList: Story = {
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <p>
        Xi used ropes<Footnote n={1}>Raph Levien, xi-editor retrospective.</Footnote> and so does
        Zed
        <Footnote n={2}>The SumTree in zed-industries/zed.</Footnote>.
      </p>
      <FootnoteList
        notes={[
          { n: 1, content: 'Raph Levien, xi-editor retrospective.' },
          { n: 2, content: 'The SumTree in zed-industries/zed.' },
        ]}
      />
    </div>
  ),
};
