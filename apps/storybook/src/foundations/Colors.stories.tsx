import { COLOR_TOKENS, cssVar, type ColorToken } from '@romeosarkar10x-lab/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Grid, Sample, Section } from './Swatch.tsx';

const meta = {
  title: 'Foundations/Colors',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const by = (pred: (t: ColorToken) => boolean): readonly ColorToken[] => COLOR_TOKENS.filter(pred);
const ramp = (prefix: string) => by((t) => t.startsWith(`${prefix}-`) && /\d$/.test(t));

const GROUPS = [
  ['Stone (neutrals)', ramp('stone')],
  ['Signal (accent)', ramp('signal')],
  [
    'Azure · green · amber · red',
    [...ramp('azure'), ...ramp('green'), ...ramp('amber'), ...ramp('red')],
  ],
  ['Surfaces', by((t) => /^(bg|surface)/.test(t))],
  ['Text', by((t) => t.startsWith('text'))],
  ['Borders & rings', by((t) => /^(border|ring)/.test(t))],
  ['Accent & links', by((t) => /^(accent|link)/.test(t))],
  ['Status', by((t) => ['success', 'warning', 'danger', 'info'].includes(t))],
  ['Syntax', by((t) => t.startsWith('syn-'))],
] as const;

/** Every color token, grouped. Toggle the theme toolbar to see the dark ("ink") overrides. */
export const Palette: Story = {
  render: () => (
    <>
      {GROUPS.map(([title, tokens]) => (
        <Section key={title} title={title}>
          <Grid min={130}>
            {tokens.map((t) => (
              <Sample key={t} token={t} preview={{ background: cssVar(t) }} />
            ))}
          </Grid>
        </Section>
      ))}
    </>
  ),
};
