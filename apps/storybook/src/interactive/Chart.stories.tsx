import {
  Chart,
  chartSeriesListSchema,
  parseWith,
  type LineChartProps,
} from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const sizes = ['1K', '10K', '100K', '1M'];
const series = [
  { name: 'string', data: sizes.map((x, i) => ({ x, y: [0.4, 4, 41, 412][i] ?? 0 })) },
  { name: 'gap buffer', data: sizes.map((x, i) => ({ x, y: [0.2, 0.6, 1.4, 3.1][i] ?? 0 })) },
  { name: 'rope', data: sizes.map((x, i) => ({ x, y: [0.3, 0.5, 0.7, 0.9][i] ?? 0 })) },
] as const;

/** Args typed against the line branch of the `type` union; the bar chart uses `render`. */
const meta = {
  title: 'Interactive/Chart',
  component: Chart,
  args: { series, unit: 'µs', xLabel: 'doc size', yLabel: 'insert' },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}>{Story()}</div>],
} satisfies Meta<LineChartProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'string' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  },
};

export const SingleSeries: Story = { args: { series: [series[2]], yLabel: 'rope insert' } };

export const Bar: Story = {
  render: () => (
    <Chart
      type="bar"
      unit=" µs"
      data={[
        { label: 'string', v: 412 },
        { label: 'gap buffer', v: 3.1 },
        { label: 'rope', v: 0.9, hl: true },
      ]}
    />
  ),
};

/**
 * Untrusted JSON goes through `chartSeriesListSchema` first. Mismatched x values are
 * rejected with a typed error instead of drawing a broken chart.
 */
export const ValidatedFromJson: Story = {
  render: () => {
    const json: unknown = JSON.parse(
      '[{"name":"a","data":[{"x":1,"y":2},{"x":2,"y":3}]},{"name":"b","data":[{"x":1,"y":1},{"x":3,"y":4}]}]',
    );
    return parseWith(chartSeriesListSchema, json).match(
      (ok) => <Chart series={ok} />,
      (e) => (
        <pre role="alert" style={{ color: 'var(--danger)' }}>
          {e.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('\n')}
        </pre>
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('1.data: series must share x values');
  },
};
