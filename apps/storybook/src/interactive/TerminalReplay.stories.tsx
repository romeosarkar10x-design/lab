import { TerminalReplay } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

const meta = {
  title: 'Interactive/TerminalReplay',
  component: TerminalReplay,
  args: {
    title: 'zsh — rope-bench',
    steps: [
      { cmd: 'cargo bench --bench insert' },
      { out: '   Compiling rope v0.2.0', tone: 'dim' },
      { out: 'insert/rope/1M      time: [0.91 µs 0.93 µs 0.95 µs]', delay: 300 },
      { out: 'insert/string/1M    time: [409 µs 412 µs 415 µs]' },
      { out: '✓ rope is 443× faster', tone: 'ok' },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}>{Story()}</div>],
} satisfies Meta<typeof TerminalReplay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AutoPlay: Story = {};

export const Manual: Story = {
  args: { autoPlay: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Speed 1×' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Speed 2×' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Play' }));
    await waitFor(() => expect(canvas.getByText('✓ rope is 443× faster')).toBeInTheDocument(), {
      timeout: 8000,
    });
  },
};
