import { Playground, type PlaygroundSingleProps } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const TS = `type Leaf = { text: string };
const leaves: Leaf[] = [{ text: 'Hello ' }, { text: 'rope' }];
const weight = (xs: Leaf[]): number => xs.reduce((n, l) => n + l.text.length, 0);
console.log('weight =', weight(leaves));
console.log(leaves.map((l) => l.text).join(''));`;

const meta = {
  title: 'Interactive/Playground',
  component: Playground,
  args: { code: TS, lang: 'ts', title: 'rope weight' },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}>{Story()}</div>],
} satisfies Meta<PlaygroundSingleProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TypeScript: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /run/ }));
    await expect(canvas.getByRole('log')).toHaveTextContent('weight = 10');
    await expect(canvas.getByRole('log')).toHaveTextContent('Hello rope');
  },
};

export const AutoRun: Story = { args: { autoRun: true } };

export const RuntimeError: Story = {
  args: { code: 'const r = null;\nconsole.log(r.weight);', lang: 'js', autoRun: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('log')).toHaveTextContent(/null/);
  },
};

export const MultiLanguage: Story = {
  render: () => (
    <Playground
      languages={{
        ts: 'const n: number = 21;\nconsole.log(n * 2);',
        js: 'console.log([1, 2, 3].map((x) => x * x));',
      }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'js' }));
    await userEvent.click(canvas.getByRole('button', { name: /run/ }));
    await expect(canvas.getByRole('log')).toHaveTextContent('[1,4,9]');
  },
};
