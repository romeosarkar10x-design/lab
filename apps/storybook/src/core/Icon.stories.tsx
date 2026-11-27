import { Icon, ICON_NAMES } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Core/Icon',
  component: Icon,
  args: { name: 'rocket', size: 24 },
  argTypes: { name: { control: 'select', options: ICON_NAMES } },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};

/** With `title`, the icon is exposed to assistive tech as an image. */
export const Labelled: Story = {
  args: { name: 'github', title: 'GitHub' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'GitHub' })).toBeInTheDocument();
  },
};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: 8,
        padding: 16,
      }}
    >
      {ICON_NAMES.map((n) => (
        <figure
          key={n}
          style={{
            margin: 0,
            display: 'grid',
            justifyItems: 'center',
            gap: 8,
            padding: 12,
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius)',
          }}
        >
          <Icon {...args} name={n} />
          <figcaption
            style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}
          >
            {n}
          </figcaption>
        </figure>
      ))}
    </div>
  ),
};
