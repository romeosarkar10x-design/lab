import { Badge, ContentTable } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Content/ContentTable',
  component: ContentTable,
  args: {
    columns: [
      'structure',
      { label: 'insert', numeric: true },
      { label: 'index', numeric: true },
      'verdict',
    ],
    rows: [
      ['string', '412 µs', '2 ns', <Badge key="v">naive</Badge>],
      [
        'gap buffer',
        '3.1 µs',
        '4 ns',
        <Badge key="v" variant="info">
          local edits
        </Badge>,
      ],
      [
        'rope',
        '0.9 µs',
        '38 ns',
        <Badge key="v" variant="accent">
          winner
        </Badge>,
      ],
    ],
  },
} satisfies Meta<typeof ContentTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DataDriven: Story = {};
export const Zebra: Story = { args: { zebra: true } };

/** Free-form children instead of `columns`/`rows` — the two modes are mutually exclusive. */
export const Children: Story = {
  render: () => (
    <ContentTable>
      <thead>
        <tr>
          <th>op</th>
          <th className="r10-num">big-O</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>split</td>
          <td className="r10-num">O(log n)</td>
        </tr>
      </tbody>
    </ContentTable>
  ),
};
