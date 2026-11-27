import { describe, expect, it } from 'vitest';

import { describeTexError, parseTex } from './tex.ts';

describe('parseTex', () => {
  it('parses fractions, scripts and symbols', () => {
    const r = parseTex(String.raw`\frac{a}{b} + x^2_{i} \le \Theta`);
    expect(r.isOk()).toBe(true);
    expect(r._unsafeUnwrap()).toEqual([
      { kind: 'frac', num: [{ kind: 'var', text: 'a' }], den: [{ kind: 'var', text: 'b' }] },
      { kind: 'op', text: '+' },
      { kind: 'var', text: 'x' },
      { kind: 'sup', body: [{ kind: 'sym', text: '2' }] },
      { kind: 'sub', body: [{ kind: 'var', text: 'i' }] },
      { kind: 'op', text: '≤' },
      { kind: 'sym', text: 'Θ' },
    ]);
  });

  it('maps minus to a real minus sign and recognises functions', () => {
    expect(parseTex(String.raw`\log n - 1`)._unsafeUnwrap()).toEqual([
      { kind: 'fn', name: 'log' },
      { kind: 'var', text: 'n' },
      { kind: 'op', text: '−' },
      { kind: 'sym', text: '1' },
    ]);
  });

  it.each([
    ['{a', 'unclosed-group'],
    ['a}', 'unexpected-close'],
    [String.raw`\frac{a}`, 'missing-argument'],
    ['x^', 'missing-argument'],
    ['\\', 'trailing-backslash'],
  ] as const)('rejects %s with %s', (src, kind) => {
    const r = parseTex(src);
    expect(r.isErr()).toBe(true);
    expect(r._unsafeUnwrapErr().kind).toBe(kind);
    expect(describeTexError(r._unsafeUnwrapErr())).toMatch(/at \d+/);
  });
});
