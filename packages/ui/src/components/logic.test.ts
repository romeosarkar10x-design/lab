import { describe, expect, it } from 'vitest';

import { initials } from './core/Avatar.tsx';
import { parseKeys } from './core/Kbd.tsx';
import { actionableIndices, step } from './feedback/ContextMenu.tsx';
import { percentOf } from './forms/Slider.tsx';
import { niceMax } from './interactive/Chart.tsx';
import { neighbourhood } from './interactive/Diagram.tsx';
import { runSnippet } from './interactive/Playground.tsx';
import { tally, toggleVote } from './interactive/Poll.tsx';
import { keyToIndex } from './interactive/Quiz.tsx';
import { stripTypes } from './interactive/stripTypes.ts';
import { initialExpanded, type TreeNode } from './navigation/TreeNav.tsx';

describe('small pure helpers', () => {
  it('initials', () => {
    expect(initials('ada lovelace byron')).toBe('AL');
    expect(initials('   ')).toBe('?');
  });

  it('parseKeys', () => {
    expect(parseKeys('Cmd + Shift+K')).toEqual(['Cmd', 'Shift', 'K']);
  });

  it('percentOf clamps and guards empty ranges', () => {
    expect(percentOf(50, 0, 200)).toBe(25);
    expect(percentOf(500, 0, 100)).toBe(100);
    expect(percentOf(1, 5, 5)).toBe(0);
  });

  it('niceMax rounds to 1/2/5 × 10ⁿ', () => {
    expect(niceMax(0.7)).toBe(1);
    expect(niceMax(13)).toBe(20);
    expect(niceMax(420)).toBe(500);
    expect(niceMax(Number.NaN)).toBe(1);
  });

  it('keyToIndex maps digits within range only', () => {
    expect(keyToIndex('1', 3)).toBe(0);
    expect(keyToIndex('4', 3)).toBeNull();
    expect(keyToIndex('a', 3)).toBeNull();
  });
});

describe('Poll', () => {
  it('toggles single and multi votes', () => {
    expect(toggleVote([], 1, false)).toEqual([1]);
    expect(toggleVote([1], 1, false)).toEqual([]);
    expect(toggleVote([1], 2, false)).toEqual([2]);
    expect(toggleVote([1], 2, true)).toEqual([1, 2]);
    expect(toggleVote([1, 2], 1, true)).toEqual([2]);
  });

  it('tallies including own vote', () => {
    const t = tally(
      [
        { label: 'a', votes: 1 },
        { label: 'b', votes: 2 },
      ],
      [0],
    );
    expect(t.counts).toEqual([2, 2]);
    expect(t.total).toBe(4);
    expect(t.percents).toEqual([50, 50]);
  });
});

describe('ContextMenu keyboard model', () => {
  const items = [
    { heading: 'h' },
    { label: 'a' },
    'divider',
    { label: 'b', disabled: true },
    { label: 'c' },
  ] as const;

  it('skips headings, dividers and disabled items, wrapping around', () => {
    const idx = actionableIndices(items);
    expect(idx).toEqual([1, 4]);
    expect(step(idx, -1, 1)).toBe(1);
    expect(step(idx, 1, 1)).toBe(4);
    expect(step(idx, 4, 1)).toBe(1);
    expect(step(idx, -1, -1)).toBe(4);
    expect(step([], -1, 1)).toBe(-1);
  });
});

describe('Diagram', () => {
  it('neighbourhood includes direct neighbours only', () => {
    const near = neighbourhood('b', [
      { from: 'a', to: 'b' },
      { from: 'b', to: 'c' },
      { from: 'c', to: 'd' },
    ]);
    expect([...near].sort()).toEqual(['a', 'b', 'c']);
    expect(neighbourhood(null, []).size).toBe(0);
  });
});

describe('TreeNav', () => {
  const tree: readonly TreeNode[] = [
    {
      id: 'a',
      label: 'A',
      children: [{ id: 'a1', label: 'A1', children: [{ id: 'a1x', label: 'A1x' }] }],
    },
    { id: 'b', label: 'B', defaultOpen: true, children: [{ id: 'b1', label: 'B1' }] },
  ];

  it('expands ancestors of the active node plus defaultOpen nodes', () => {
    expect([...initialExpanded(tree, 'a1x')].sort()).toEqual(['a', 'a1']);
    expect([...initialExpanded(tree, undefined)]).toEqual(['b']);
  });
});

describe('Playground', () => {
  it('strips simple type annotations', () => {
    const js = stripTypes(
      'interface P {\n  x: number;\n}\nconst f = (a: number): number => a as number;',
    );
    expect(js).not.toContain('interface');
    expect(js).not.toMatch(/: number/);
  });

  it('captures console output and errors without throwing', () => {
    expect(runSnippet('console.log("hi", { a: 1 })', 'js')).toEqual([
      { kind: 'log', text: 'hi {"a":1}' },
    ]);
    expect(runSnippet('throw new Error("boom")', 'js')).toEqual([{ kind: 'err', text: 'boom' }]);
    expect(runSnippet('', 'js')).toEqual([{ kind: 'idle', text: '(no output)' }]);
  });
});
