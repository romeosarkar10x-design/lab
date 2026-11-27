import { Blockquote } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Content/Blockquote',
  component: Blockquote,
  args: {
    children:
      'Premature optimization is the root of all evil — yet we should not pass up our opportunities in that critical 3%.',
    cite: 'Donald Knuth, 1974',
  },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}>{Story()}</div>],
} satisfies Meta<typeof Blockquote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Accent: Story = {};
export const Plain: Story = { args: { variant: 'plain' } };
export const NoCitation: Story = { args: { cite: undefined } };
