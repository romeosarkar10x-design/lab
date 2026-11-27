// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { readFileSync } from 'node:fs';

import {
  COLOR_TOKENS,
  cssVar,
  EFFECT_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_TOKENS,
} from './tokens.ts';

const read = (name: string): string =>
  readFileSync(new URL(`./styles/tokens/${name}.css`, import.meta.url), 'utf8');
const [colors, typography, spacing, effects] = ['colors', 'typography', 'spacing', 'effects'].map(
  read,
) as [string, string, string, string];

const declared = (css: string): readonly string[] => [
  ...new Set([...css.matchAll(/(?:^|[\s;{])--([a-z0-9-]+)\s*:/gm)].map((m) => m[1] ?? '')),
];
const DARK = /^\[data-theme="dark"\]/m;
const darkStart = (css: string): number => css.search(DARK);
const lightOnly = (css: string): string => css.slice(0, darkStart(css));

describe('design tokens', () => {
  it.each([
    ['colors', declared(lightOnly(colors)), COLOR_TOKENS],
    ['typography', declared(typography), TYPOGRAPHY_TOKENS],
    ['spacing', declared(spacing), SPACING_TOKENS],
    ['effects', declared(effects), EFFECT_TOKENS],
  ] as const)('%s.css matches tokens.ts', (_name, css, ts) => {
    expect([...ts]).toEqual(css);
  });

  it('dark theme only overrides existing light tokens', () => {
    const dark = declared(colors.slice(darkStart(colors)));
    expect(dark.filter((t) => !(COLOR_TOKENS as readonly string[]).includes(t))).toEqual([]);
  });

  it('cssVar builds a typed var() reference', () => {
    expect(cssVar('accent')).toBe('var(--accent)');
  });
});
