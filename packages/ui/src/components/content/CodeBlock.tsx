import { useState, type ComponentProps, type MouseEvent } from 'react';

import { copyText } from '../../lib/clipboard.ts';
import { cx } from '../../lib/cx.ts';
import { escapeHtml, type TrustedHtml } from '../../lib/html.ts';
import { useTimedFlag } from '../../lib/useTimedFlag.ts';
import type { LineRange } from '../../schemas/anchor.ts';
import { Icon } from '../core/Icon.tsx';
import './CodeBlock.css';

const KEYWORDS: ReadonlySet<string> = new Set(
  'const let var function return if else for while do new class extends import export from default async await yield of in typeof instanceof try catch throw switch case break continue this null true false undefined void delete fn pub struct impl use match mut def lambda type interface enum public private static package'.split(
    ' ',
  ),
);
const HASH_COMMENT_LANGS: ReadonlySet<string> = new Set([
  'bash',
  'sh',
  'shell',
  'zsh',
  'python',
  'py',
  'ruby',
  'rb',
  'toml',
  'yaml',
  'yml',
  'ini',
  'rust',
  'r',
]);

const NO_LINES: readonly number[] = [];

type TokenKind = 'com' | 'str' | 'num' | 'word' | 'ws' | 'any';

const span = (cls: string, text: string): string =>
  `<span class="${cls}">${escapeHtml(text)}</span>`;

/**
 * Highlight one line with the built-in tokenizer. Output is escaped HTML with
 * `tk-*` spans (com/str/num/kw/cls/fn/punct) — safe to inject.
 */
export function highlightLine(line: string, lang = ''): TrustedHtml {
  const hash = HASH_COMMENT_LANGS.has(lang.toLowerCase());
  const specs: readonly (readonly [TokenKind, RegExp])[] = [
    ['com', hash ? /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)/y : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/y],
    ['str', /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/y],
    ['num', /(\b0x[0-9a-fA-F]+|\b\d[\d_]*(?:\.\d+)?\b)/y],
    ['word', /([A-Za-z_$][\w$]*)/y],
    ['ws', /(\s+)/y],
    ['any', /([^\s\w$])/y],
  ];
  let i = 0;
  let out = '';
  outer: while (i < line.length) {
    for (const [kind, re] of specs) {
      re.lastIndex = i;
      const m = re.exec(line);
      if (m?.index !== i) continue;
      const t = m[0];
      switch (kind) {
        case 'com':
        case 'str':
        case 'num':
          out += span(`tk-${kind}`, t);
          break;
        case 'word':
          if (KEYWORDS.has(t)) out += span('tk-kw', t);
          else if (/^[A-Z]/.test(t)) out += span('tk-cls', t);
          else if (line.charAt(i + t.length) === '(') out += span('tk-fn', t);
          else out += escapeHtml(t);
          break;
        case 'any':
          out += span('tk-punct', t);
          break;
        case 'ws':
          out += escapeHtml(t);
          break;
      }
      i += t.length;
      continue outer;
    }
    out += escapeHtml(line.charAt(i));
    i += 1;
  }
  return (out === '' ? '&nbsp;' : out) as TrustedHtml;
}

/** Format a 1-based line range as "L8" or "L8–L11"; `''` for no range. */
export function fmtLines(range: LineRange | null): string {
  if (range === null) return '';
  const [a, b] = range;
  return a === b ? `L${String(a)}` : `L${String(a)}–L${String(b)}`;
}

/** Next selection after clicking line `n` (shift extends, re-click clears). Pure. */
export function nextSelection(sel: LineRange | null, n: number, extend: boolean): LineRange | null {
  if (extend && sel !== null) return [Math.min(sel[0], n), Math.max(sel[1], n)];
  if (sel?.[0] === n && sel[1] === n) return null;
  return [n, n];
}

interface CodeBlockBaseProps extends Omit<ComponentProps<'div'>, 'onSelect' | 'children'> {
  /** Raw source. Highlighted by the built-in tokenizer unless `html` is given. Also what "copy" copies. */
  readonly code: string;
  /** Language label shown in the bar (also selects comment syntax). Default `'text'`. */
  readonly lang?: string;
  /** Optional filename shown on the left of the bar. */
  readonly filename?: string;
  /** Show the line-number gutter. Default true. */
  readonly showLineNumbers?: boolean;
  /** 1-based line numbers to emphasize. */
  readonly highlightLines?: readonly number[];
  /** Show the copy button. Default true. */
  readonly copyable?: boolean;
  /** Pre-highlighted HTML (e.g. from Shiki) — bypasses the tokenizer. */
  readonly html?: TrustedHtml;
  /** Called when the selection chip in the bar is clicked (copy a #L8-L11 link). */
  readonly onCopyLineLink?: (range: LineRange) => void;
}

/** Static block: no line selection. */
export type CodeBlockStaticProps = CodeBlockBaseProps & {
  readonly selectable?: false;
  readonly selectedLines?: never;
  readonly onSelectLines?: never;
};

/** Selectable block: controlled (`selectedLines`) or internal selection. */
export type CodeBlockSelectableProps = CodeBlockBaseProps & {
  /** Line numbers become buttons: click selects, shift-click extends a range. */
  readonly selectable: true;
  /** Controlled selection, or `null` for none. Omit for uncontrolled. */
  readonly selectedLines?: LineRange | null;
  readonly onSelectLines?: (range: LineRange | null) => void;
};

/** Selection is opt-in; when on it is either controlled (`selectedLines`) or internal. */
export type CodeBlockProps = CodeBlockStaticProps | CodeBlockSelectableProps;

/**
 * Syntax-highlighted code block: filename bar, language tag, copy, line numbers + highlights.
 * With `selectable`, clicking a line number selects it (shift-click extends to a range);
 * the bar shows a link chip for the selection. Lines carry `data-line` for anchoring.
 */
export function CodeBlock({
  code,
  lang = 'text',
  filename,
  showLineNumbers = true,
  highlightLines = NO_LINES,
  copyable = true,
  html,
  selectable = false,
  selectedLines,
  onSelectLines,
  onCopyLineLink,
  className,
  ...rest
}: CodeBlockProps) {
  const [copied, flashCopied] = useTimedFlag(1400);
  const [innerSel, setInnerSel] = useState<LineRange | null>(null);
  const sel = selectedLines === undefined ? innerSel : selectedLines;
  const setSel = (r: LineRange | null) => {
    if (selectedLines === undefined) setInnerSel(r);
    onSelectLines?.(r);
  };
  const lines = code.replace(/\n$/, '').split('\n');
  const copy = () => {
    void copyText(code).map(flashCopied);
  };
  const clickLine = (n: number) => (e: MouseEvent<HTMLButtonElement>) => {
    setSel(nextSelection(sel, n, e.shiftKey));
  };

  return (
    <div className={cx('r10-cb', className)} {...rest}>
      <div className="r10-cb__bar">
        <div className="r10-cb__dots">
          <span className="r10-cb__dot" />
          <span className="r10-cb__dot" />
          <span className="r10-cb__dot" />
        </div>
        {filename !== undefined && <span className="r10-cb__file">{filename}</span>}
        <span className="r10-cb__spacer" />
        {sel !== null && (
          <span className="r10-cb__sel">
            <button
              type="button"
              title="Copy link to these lines"
              onClick={() => onCopyLineLink?.(sel)}
            >
              <Icon name="link" size={12} />
              {fmtLines(sel)}
            </button>
            <button
              type="button"
              className="r10-cb__sel-x"
              aria-label="Clear selection"
              onClick={() => {
                setSel(null);
              }}
            >
              <Icon name="x" size={12} />
            </button>
          </span>
        )}
        <span className="r10-cb__lang">{lang}</span>
        {copyable && (
          <button
            type="button"
            className={cx('r10-cb__copy', copied && 'r10-cb__copy--ok')}
            onClick={copy}
            aria-label={copied ? 'Copied' : 'Copy code'}
          >
            <Icon name={copied ? 'check' : 'copy'} size={15} />
          </button>
        )}
      </div>
      {/* Focusable so wide code can be scrolled with the keyboard (axe: scrollable-region-focusable). */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="r10-cb__scroll" tabIndex={0}>
        {html === undefined ? (
          lines.map((ln, idx) => {
            const n = idx + 1;
            const inSel = sel !== null && n >= sel[0] && n <= sel[1];
            return (
              <div
                className="r10-cb__line"
                key={n}
                data-line={n}
                data-hl={highlightLines.includes(n)}
                data-sel={inSel}
              >
                {showLineNumbers &&
                  (selectable ? (
                    <button
                      type="button"
                      className="r10-cb__ln r10-cb__ln--btn"
                      onClick={clickLine(n)}
                      aria-label={`Select line ${String(n)}`}
                      aria-pressed={inSel}
                    >
                      {n}
                    </button>
                  ) : (
                    <span className="r10-cb__ln">{n}</span>
                  ))}
                <span
                  className="r10-cb__code"
                  dangerouslySetInnerHTML={{ __html: highlightLine(ln, lang) }}
                />
              </div>
            );
          })
        ) : (
          <div className="r10-cb__line">
            <span className="r10-cb__code" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        )}
      </div>
    </div>
  );
}
