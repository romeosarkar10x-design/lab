import { Badge, BADGE_VARIANTS } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Core/Badge',
  component: Badge,
  args: { children: 'draft' },
  argTypes: { variant: { control: 'select', options: BADGE_VARIANTS } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDot: Story = { args: { variant: 'success', dot: true, children: 'deployed' } };

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {BADGE_VARIANTS.map((v) => (
        <Badge key={v} {...args} variant={v} dot>
          {v}
        </Badge>
      ))}
    </div>
  ),
};
