import { describe, expect, it } from 'vitest';

import { diffLines, lineNo, splitRows } from './diff.ts';

describe('diffLines', () => {
  it('returns only eq rows for identical input', () => {
    expect(diffLines('a\nb\n', 'a\nb').map((r) => r.type)).toEqual(['eq', 'eq']);
  });

  it('finds a minimal edit', () => {
    const rows = diffLines('a\nb\nc', 'a\nB\nc\nd');
    expect(rows).toEqual([
      { type: 'eq', a: 1, b: 1, text: 'a' },
      { type: 'del', a: 2, text: 'b' },
      { type: 'add', b: 2, text: 'B' },
      { type: 'eq', a: 3, b: 3, text: 'c' },
      { type: 'add', b: 4, text: 'd' },
    ]);
  });

  it('pairs del/add runs side by side with null padding', () => {
    const { left, right } = splitRows(diffLines('x\ny\nz', 'x\nq'));
    expect(left.map((r) => r?.text ?? null)).toEqual(['x', 'y', 'z']);
    expect(right.map((r) => r?.text ?? null)).toEqual(['x', 'q', null]);
  });

  it('exposes the right gutter number per side', () => {
    const [eq, del, add] = diffLines('a\nb', 'a\nc');
    expect(eq && lineNo(eq, 'b')).toBe(1);
    expect(del && lineNo(del, 'b')).toBeUndefined();
    expect(add && lineNo(add, 'a')).toBeUndefined();
  });
});
