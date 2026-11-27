import { Callout, CALLOUT_VARIANTS } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Content/Callout',
  component: Callout,
  args: { children: 'Ropes win once edits land in the middle of documents larger than a few KB.' },
  argTypes: { variant: { control: 'inline-radio', options: CALLOUT_VARIANTS } },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}>{Story()}</div>],
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Note: Story = {};
export const CustomTitle: Story = { args: { variant: 'tip', title: 'Rule of thumb' } };
export const Untitled: Story = { args: { variant: 'info', title: null } };

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12 }}>
      {CALLOUT_VARIANTS.map((v) => (
        <Callout key={v} {...args} variant={v} />
      ))}
    </div>
  ),
};
