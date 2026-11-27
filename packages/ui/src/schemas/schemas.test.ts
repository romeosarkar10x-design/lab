import { describe, expect, it } from 'vitest';

import {
  chartSeriesListSchema,
  commentSchema,
  diagramSchema,
  lineRangeSchema,
  parseWith,
  quizSchema,
  terminalScriptSchema,
  treeNodeSchema,
} from './index.ts';

describe('schemas', () => {
  it('diagram: rejects duplicate ids and dangling edges', () => {
    const r = parseWith(diagramSchema, {
      nodes: [
        { id: 'a', label: 'A', x: 0, y: 0 },
        { id: 'a', label: 'A again', x: 1, y: 0 },
      ],
      edges: [{ from: 'a', to: 'ghost' }],
    });
    expect(r.isErr()).toBe(true);
    const messages = r._unsafeUnwrapErr().issues.map((i) => i.message);
    expect(messages).toEqual(['duplicate node id "a"', 'unknown node "ghost"']);
  });

  it('diagram: defaults edges to []', () => {
    expect(parseWith(diagramSchema, { nodes: [] })._unsafeUnwrap().edges).toEqual([]);
  });

  it('chart: series must share x values', () => {
    const bad = [
      { name: 'a', data: [{ x: 1, y: 1 }] },
      { name: 'b', data: [{ x: 2, y: 1 }] },
    ];
    expect(chartSeriesListSchema.safeParse(bad).success).toBe(false);
  });

  it('quiz: exactly one correct answer', () => {
    const base = { question: 'q', options: [{ label: 'a' }, { label: 'b' }] };
    expect(quizSchema.safeParse(base).success).toBe(false);
    expect(
      quizSchema.safeParse({ ...base, options: [{ label: 'a', correct: true }, { label: 'b' }] })
        .success,
    ).toBe(true);
  });

  it('terminal: steps are cmd xor out (strict)', () => {
    expect(terminalScriptSchema.safeParse([{ cmd: 'ls' }, { out: 'a', tone: 'ok' }]).success).toBe(
      true,
    );
    expect(terminalScriptSchema.safeParse([{ cmd: 'ls', out: 'x' }]).success).toBe(false);
  });

  it('line ranges are ordered', () => {
    expect(lineRangeSchema.safeParse([3, 8]).success).toBe(true);
    expect(lineRangeSchema.safeParse([8, 3]).success).toBe(false);
  });

  it('tree nodes recurse', () => {
    const r = treeNodeSchema.safeParse({
      id: 'r',
      label: 'root',
      children: [{ id: 'c', label: 'c', icon: 'nope' }],
    });
    expect(r.success).toBe(false);
  });

  it('comments reject unknown reactions', () => {
    const r = commentSchema.safeParse({
      id: '1',
      author: 'a',
      time: 'now',
      body: 'hi',
      reactions: [{ type: 'thumbsup', count: 1 }],
    });
    expect(r.success).toBe(false);
  });
});
