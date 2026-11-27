import { CodeTabs } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { ROPE_PY, ROPE_RS, ROPE_TS } from '../fixtures.ts';

const meta = {
  title: 'Interactive/CodeTabs',
  component: CodeTabs,
  args: {
    sync: false,
    tabs: [
      { label: 'ts', code: ROPE_TS, filename: 'rope.ts' },
      { label: 'rust', code: ROPE_RS, filename: 'rope.rs' },
      { label: 'python', code: ROPE_PY, filename: 'rope.py' },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}>{Story()}</div>],
} satisfies Meta<typeof CodeTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'rust' }));
    await expect(canvas.getByRole('tab', { name: 'rust' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(canvas.getByText('rope.rs')).toBeInTheDocument();
  },
};

/** Two synced groups: picking a language in one switches the other. */
export const SyncedAcrossPage: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <CodeTabs tabs={args.tabs} sync />
      <CodeTabs tabs={args.tabs} sync defaultIndex={0} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const [first] = canvas.getAllByRole('tab', { name: 'python' });
    if (first) await userEvent.click(first);
    for (const tab of canvas.getAllByRole('tab', { name: 'python' })) {
      await expect(tab).toHaveAttribute('aria-selected', 'true');
    }
  },
};
