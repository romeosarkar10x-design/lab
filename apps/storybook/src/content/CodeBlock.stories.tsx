import {
  CodeBlock,
  trustedHtml,
  type CodeBlockStaticProps,
  type LineRange,
} from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';

import { ROPE_PY, ROPE_TS } from '../fixtures.ts';

/**
 * Args are typed against the static branch of the `CodeBlockProps` union
 * (Storybook's arg inference can't distribute over it); selectable stories use `render`.
 */
const meta = {
  title: 'Content/CodeBlock',
  component: CodeBlock,
  args: { code: ROPE_TS, lang: 'ts', filename: 'rope.ts' },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}>{Story()}</div>],
} satisfies Meta<CodeBlockStaticProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Highlighted: Story = { args: { highlightLines: [11, 12, 13] } };
export const HashComments: Story = { args: { code: ROPE_PY, lang: 'python', filename: 'rope.py' } };
export const Bare: Story = { args: { showLineNumbers: false, copyable: false } };

/** Pre-highlighted HTML must be wrapped in `trustedHtml()` — plain strings don't type-check. */
export const PreHighlighted: Story = {
  args: {
    code: 'let x = 1;',
    filename: 'shiki.ts',
    html: trustedHtml(
      '<span class="tk-kw">let</span> x <span class="tk-punct">=</span> <span class="tk-num">1</span>;',
    ),
  },
};

const onSelectLines = fn();
const onCopyLineLink = fn();

export const SelectableUncontrolled: Story = {
  render: (args) => (
    <CodeBlock
      code={args.code}
      lang="ts"
      filename="rope.ts"
      selectable
      onSelectLines={onSelectLines}
      onCopyLineLink={onCopyLineLink}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Select line 8' }));
    await userEvent.keyboard('{Shift>}');
    await userEvent.click(canvas.getByRole('button', { name: 'Select line 11' }));
    await userEvent.keyboard('{/Shift}');
    await expect(onSelectLines).toHaveBeenLastCalledWith([8, 11]);
    await userEvent.click(canvas.getByRole('button', { name: /L8–L11/ }));
    await expect(onCopyLineLink).toHaveBeenCalledWith([8, 11]);
    await userEvent.click(canvas.getByRole('button', { name: 'Clear selection' }));
    await expect(onSelectLines).toHaveBeenLastCalledWith(null);
  },
};

export const SelectableControlled: Story = {
  render: function Render(args) {
    const [sel, setSel] = useState<LineRange | null>([3, 4]);
    return (
      <div style={{ display: 'grid', gap: 8 }}>
        <CodeBlock
          code={args.code}
          lang="ts"
          filename="rope.ts"
          selectable
          selectedLines={sel}
          onSelectLines={setSel}
        />
        <code>selection = {JSON.stringify(sel)}</code>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Select line 6' }));
    await expect(canvas.getByText('selection = [6,6]')).toBeInTheDocument();
  },
};
