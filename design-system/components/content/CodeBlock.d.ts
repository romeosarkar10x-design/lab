import React from 'react';

export interface CodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Raw source. Highlighted by the built-in tokenizer unless `html` is given. */
  code?: string;
  /** Language label shown in the bar (also selects comment syntax). */
  lang?: string;
  /** Optional filename shown on the left of the bar. */
  filename?: string;
  /** Show the line-number gutter. Default true. */
  showLineNumbers?: boolean;
  /** 1-based line numbers to emphasize. */
  highlightLines?: number[];
  /** Show the copy button. Default true. */
  copyable?: boolean;
  /** Pre-highlighted HTML (e.g. from Shiki) — bypasses the tokenizer. */
  html?: string;
  /** Line numbers become buttons: click selects, shift-click extends a range. */
  selectable?: boolean;
  /** Controlled selection as [startLine, endLine] (1-based, inclusive), or null. */
  selectedLines?: [number, number] | null;
  onSelectLines?: (range: [number, number] | null) => void;
  /** Called when the selection chip in the bar is clicked (copy a #L8-L11 link). */
  onCopyLineLink?: (range: [number, number]) => void;
}

/** Syntax-highlighted code block with filename bar, copy, line numbers, highlights and linkable line ranges. */
export function CodeBlock(props: CodeBlockProps): JSX.Element;
export function highlightLine(line: string, lang?: string): string;
export function fmtLines(range: [number, number] | null): string;
