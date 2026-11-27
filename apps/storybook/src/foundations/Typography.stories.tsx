import { cssVar, TYPOGRAPHY_TOKENS } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Section } from './Swatch.tsx';

const meta = { title: 'Foundations/Typography' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const SIZES = TYPOGRAPHY_TOKENS.filter((t) => t.startsWith('text-'));
const FAMILIES = TYPOGRAPHY_TOKENS.filter((t) => t.startsWith('font-'));

export const Families: Story = {
  render: () => (
    <Section title="families">
      {FAMILIES.map((f) => (
        <p key={f} style={{ fontFamily: cssVar(f), fontSize: 28, margin: '0 0 12px' }}>
          {f} — Ropes are trees of strings 0123
        </p>
      ))}
    </Section>
  ),
};

export const Scale: Story = {
  render: () => (
    <Section title="scale">
      {SIZES.map((s) => (
        <div key={s} style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 8 }}>
          <code style={{ width: 90, fontSize: 11, color: 'var(--text-muted)' }}>--{s}</code>
          <span style={{ fontSize: cssVar(s), fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>
            Split & concat
          </span>
        </div>
      ))}
    </Section>
  ),
};

export const Prose: Story = {
  render: () => (
    <article className="prose" style={{ maxWidth: 'var(--content-max)' }}>
      <h1>Ropes, from scratch</h1>
      <p>
        A <a href="#rope">rope</a> stores text as a balanced tree. Inserting into the middle of a
        1&nbsp;MB document touches <code>O(log n)</code> nodes instead of copying a megabyte.
      </p>
      <h2>Why not a string?</h2>
      <ul>
        <li>Strings are contiguous: every insert shifts the tail.</li>
        <li>Gap buffers fix local edits but not jumps.</li>
      </ul>
      <blockquote>Measure first. Then build the tree.</blockquote>
    </article>
  ),
};
