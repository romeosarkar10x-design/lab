import { Diagram, Figure } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Content/Figure',
  component: Figure,
} satisfies Meta<typeof Figure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithDiagram: Story = {
  args: {
    index: 3,
    caption: 'A rope with weight 11 at the root.',
    children: (
      <Diagram
        hint={null}
        nodes={[
          { id: 'root', label: 'node', sub: 'w=11', x: 1, y: 0, tone: 'accent' },
          { id: 'l', label: '"Hello_"', x: 0, y: 1 },
          { id: 'r', label: '"my_na"', x: 2, y: 1 },
        ]}
        edges={[
          { from: 'root', to: 'l' },
          { from: 'root', to: 'r' },
        ]}
      />
    ),
  },
};

const SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160"><rect width="480" height="160" fill="#c4f135"/><text x="240" y="90" font-family="monospace" font-size="20" text-anchor="middle">benchmark.svg</text></svg>',
)}`;

/** Image mode: `src` requires `alt` at the type level. */
export const WithImage: Story = {
  args: {
    index: 1,
    src: SVG,
    alt: 'Benchmark chart placeholder',
    caption: 'Insert latency, 1 MB document.',
  },
};

export const NoCorners: Story = {
  args: {
    corners: false,
    caption: 'Plain frame.',
    children: <p style={{ padding: 24, margin: 0 }}>anything goes here</p>,
  },
};
