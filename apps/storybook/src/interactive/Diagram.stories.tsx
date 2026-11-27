import { Diagram, diagramSchema, parseWith } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Interactive/Diagram',
  component: Diagram,
  args: {
    nodes: [
      { id: 'edit', label: 'keystroke', shape: 'pill', x: 0, y: 0 },
      { id: 'rope', label: 'rope.insert', sub: 'O(log n)', x: 1, y: 0, tone: 'accent' },
      { id: 'lines', label: 'line index', x: 2, y: 0 },
      { id: 'render', label: 'renderer', x: 1, y: 1 },
      { id: 'undo', label: 'undo stack', x: 2, y: 1, tone: 'muted' },
    ],
    edges: [
      { from: 'edit', to: 'rope' },
      { from: 'rope', to: 'lines', label: 'delta' },
      { from: 'rope', to: 'render' },
      { from: 'rope', to: 'undo', dashed: true },
    ],
  },
} satisfies Meta<typeof Diagram>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pipeline: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.hover(canvas.getByRole('img', { name: /rope\.insert/ }));
    await expect(canvasElement.querySelectorAll('.r10-dg__node--on')).toHaveLength(5); // itself + 4 neighbours
  },
};

export const NoHint: Story = { args: { hint: null } };

/** Graph JSON validated with `diagramSchema` — dangling edges become a readable error. */
export const InvalidGraph: Story = {
  render: () =>
    parseWith(diagramSchema, {
      nodes: [{ id: 'a', label: 'A', x: 0, y: 0 }],
      edges: [{ from: 'a', to: 'ghost' }],
    }).match(
      (g) => <Diagram nodes={g.nodes} edges={g.edges} />,
      (e) => <p role="alert">invalid diagram: {e.issues.map((i) => i.message).join('; ')}</p>,
    ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('unknown node "ghost"');
  },
};
