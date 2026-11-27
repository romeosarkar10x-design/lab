import { cssVar, EFFECT_TOKENS, SPACING_TOKENS } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Grid, Sample, Section } from './Swatch.tsx';

const meta = { title: 'Foundations/Spacing & Effects' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const box = { background: 'var(--surface)' } as const;

export const Shadows: Story = {
  render: () => (
    <Section title="shadows">
      <Grid>
        {EFFECT_TOKENS.filter((t) => t.startsWith('shadow')).map((t) => (
          <Sample key={t} token={t} preview={{ ...box, boxShadow: cssVar(t), margin: 8 }} />
        ))}
      </Grid>
    </Section>
  ),
};

export const Radii: Story = {
  render: () => (
    <Section title="radius">
      <Grid>
        {EFFECT_TOKENS.filter((t) => t.startsWith('radius')).map((t) => (
          <Sample
            key={t}
            token={t}
            preview={{ ...box, borderRadius: cssVar(t), border: '1.5px solid var(--border-ink)' }}
          />
        ))}
      </Grid>
    </Section>
  ),
};

export const Spacing: Story = {
  render: () => (
    <Section title="space scale">
      {SPACING_TOKENS.filter((t) => t.startsWith('space-')).map((t) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <code style={{ width: 90, fontSize: 11, color: 'var(--text-muted)' }}>--{t}</code>
          <span
            style={{ height: 12, width: cssVar(t), background: 'var(--accent)', borderRadius: 2 }}
          />
        </div>
      ))}
    </Section>
  ),
};

export const GridTexture: Story = {
  render: () => (
    <div
      className="bg-grid"
      style={{ height: 200, borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}
    />
  ),
};
