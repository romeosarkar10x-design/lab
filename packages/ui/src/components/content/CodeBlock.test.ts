import { describe, expect, it } from 'vitest';

import { fmtLines, highlightLine, nextSelection } from './CodeBlock.tsx';

describe('highlightLine', () => {
  it('tokenizes keywords, strings, numbers, classes and calls', () => {
    const html = highlightLine('const x = Foo.bar("hi", 42);', 'ts');
    expect(html).toContain('<span class="tk-kw">const</span>');
    expect(html).toContain('<span class="tk-str">"hi"</span>');
    expect(html).toContain('<span class="tk-num">42</span>');
    expect(html).toContain('<span class="tk-cls">Foo</span>');
    expect(html).toContain('<span class="tk-fn">bar</span>');
  });

  it('escapes HTML so source can never inject markup', () => {
    expect(highlightLine('<img src=x onerror=alert(1)>')).not.toContain('<img');
  });

  it('uses # comments only for hash languages', () => {
    expect(highlightLine('# hi', 'bash')).toContain('tk-com');
    expect(highlightLine('# hi', 'ts')).not.toContain('tk-com');
  });

  it('renders an empty line as a non-breaking space', () => {
    expect(highlightLine('')).toBe('&nbsp;');
  });
});

describe('line selection', () => {
  it('formats ranges', () => {
    expect(fmtLines(null)).toBe('');
    expect(fmtLines([8, 8])).toBe('L8');
    expect(fmtLines([8, 11])).toBe('L8–L11');
  });

  it('selects, extends and clears', () => {
    expect(nextSelection(null, 3, false)).toEqual([3, 3]);
    expect(nextSelection([3, 3], 7, true)).toEqual([3, 7]);
    expect(nextSelection([3, 7], 1, true)).toEqual([1, 7]);
    expect(nextSelection([3, 3], 3, false)).toBeNull();
  });
});
