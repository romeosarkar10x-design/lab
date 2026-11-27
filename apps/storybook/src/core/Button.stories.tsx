import { Button } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

const meta = {
  title: 'Core/Button',
  component: Button,
  args: { children: 'Read the post', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: 'primary', trailingIcon: 'arrow-right' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /read the post/i }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Secondary: Story = { args: { variant: 'secondary' } };
export const Ghost: Story = { args: { variant: 'ghost', leadingIcon: 'github' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Delete draft' } };
export const Hard: Story = {
  args: { variant: 'primary', hard: true, leadingIcon: 'rocket', children: 'Ship it' },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} size="sm">
        small
      </Button>
      <Button {...args} size="md">
        medium
      </Button>
      <Button {...args} size="lg">
        large
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  args: { variant: 'primary', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
};

/** `as="a"` switches the prop type to anchor attributes — `href` becomes required. */
export const AsLink: Story = {
  render: () => (
    <Button as="a" href="#post" variant="secondary" trailingIcon="arrow-up-right">
      Open on GitHub
    </Button>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /open on github/i })).toHaveAttribute(
      'href',
      '#post',
    );
  },
};
