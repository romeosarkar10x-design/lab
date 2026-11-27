import { Input } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Forms/Input',
  component: Input,
  args: { label: 'Email', placeholder: 'you@example.com', type: 'email' },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText('Email');
    await userEvent.type(field, 'hi@lab.dev');
    await expect(field).toHaveValue('hi@lab.dev');
  },
};

export const WithIcon: Story = {
  args: { label: 'Search', leadingIcon: 'search', type: 'search', placeholder: 'ropes…' },
};
export const WithHint: Story = { args: { hint: 'Only used for reply notifications.' } };

export const Error: Story = {
  args: { error: true, hint: 'That does not look like an email.', defaultValue: 'nope' },
  play: async ({ canvas }) => {
    const field = canvas.getByLabelText('Email');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription('That does not look like an email.');
  },
};

export const Small: Story = { args: { size: 'sm', label: 'Filter' } };
