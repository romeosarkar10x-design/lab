import { Button, Toast } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';

const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  args: { message: 'Link copied', inline: true, duration: 0 },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = { args: { detail: '#a=b-split:L8-11' } };

export const WithAction: Story = {
  args: {
    action: 'Undo',
    onAction: fn(),
    onClose: fn(),
    icon: 'pencil',
    message: 'Comment deleted',
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }));
    await expect(args.onAction).toHaveBeenCalledOnce();
  },
};

export const AutoDismiss: Story = {
  render: function Render() {
    const [open, setOpen] = useState(true);
    return open ? (
      <Toast
        inline
        message="Saved"
        duration={600}
        onClose={() => {
          setOpen(false);
        }}
      />
    ) : (
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        show again
      </Button>
    );
  },
  play: async ({ canvas }) => {
    await waitFor(
      () => expect(canvas.getByRole('button', { name: 'show again' })).toBeInTheDocument(),
      {
        timeout: 2000,
      },
    );
  },
};
