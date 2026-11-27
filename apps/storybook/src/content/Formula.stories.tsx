import { Formula, parseTex } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Content/Formula',
  component: Formula,
  args: { tex: String.raw`T(n) = 2T\left(\frac{n}{2}\right) + O(n)` },
} satisfies Meta<typeof Formula>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = { args: { tex: String.raw`\Theta(\log n)` } };
export const Block: Story = {
  args: { tex: String.raw`\sum_{i=1}^{n} i = \frac{n(n+1)}{2}`, block: true, number: 1 },
};
export const Greek: Story = { args: { tex: String.raw`\alpha + \beta \le \gamma \cdot \pi` } };

/**
 * Malformed TeX never throws: `parseTex` returns a neverthrow `Err`, and the component
 * renders the raw source with a `data-error` description.
 */
export const ParseError: Story = {
  args: { tex: String.raw`\frac{a}{` },
  play: async ({ canvasElement }) => {
    await expect(parseTex(String.raw`\frac{a}{`).isErr()).toBe(true);
    await expect(canvasElement.querySelector('[data-error]')).toHaveAttribute(
      'data-error',
      'unclosed "{" at 8',
    );
  },
};
