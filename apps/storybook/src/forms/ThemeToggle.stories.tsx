import { ThemeToggle } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect } from 'storybook/test';

const meta = {
  title: 'Forms/ThemeToggle',
  component: ThemeToggle,
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Uncontrolled: writes `data-theme` on its own target element (here a local frame, not the page). */
export const Uncontrolled: Story = {
  render: function Render(args) {
    const [frame, setFrame] = useState<HTMLDivElement | null>(null);
    return (
      <div
        ref={setFrame}
        data-theme="light"
        style={{ padding: 16, background: 'var(--bg)', color: 'var(--text)', borderRadius: 8 }}
      >
        <ThemeToggle {...args} target={frame} />
      </div>
    );
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Dark' }));
    await expect(canvasElement.querySelector('[data-theme]')).toHaveAttribute('data-theme', 'dark');
    await expect(canvas.getByRole('button', { name: 'Dark' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  },
};

export const Controlled: Story = {
  args: { value: 'dark', size: 'lg' },
};
