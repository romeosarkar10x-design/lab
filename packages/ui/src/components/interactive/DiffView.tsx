import { useMemo, useState, type ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import { highlightLine } from '../content/CodeBlock.tsx';
import { Icon } from '../core/Icon.tsx';
import { diffLines, lineNo, splitRows, type DiffRow } from './diff.ts';
import './DiffView.css';

export { diffLines, splitRows, type DiffRow } from './diff.ts';

export type DiffMode = 'unified' | 'split';

export interface DiffViewProps extends Omit<ComponentProps<'div'>, 'children'> {
  readonly before: string;
  readonly after: string;
  readonly filename?: string;
  readonly lang?: string;
  /** Initial mode; the user can toggle. Default `'unified'`. */
  readonly mode?: DiffMode;
}

const SIGN = { eq: ' ', add: '+', del: '−' } as const satisfies Record<DiffRow['type'], string>;

function Row({
  row,
  n,
  lang,
}: {
  readonly row: DiffRow | null;
  readonly n: number | undefined;
  readonly lang: string;
}) {
  return (
    <div
      className={cx(
        'r10-diff__row',
        row === null ? 'r10-diff__row--empty' : row.type !== 'eq' && `r10-diff__row--${row.type}`,
      )}
    >
      <span className="r10-diff__n">{n ?? ''}</span>
      <span className="r10-diff__sig">{row === null ? '' : SIGN[row.type]}</span>
      <span
        dangerouslySetInnerHTML={{ __html: row === null ? '' : highlightLine(row.text, lang) }}
      />
    </div>
  );
}

const MODES = [
  { mode: 'unified', icon: 'rows' },
  { mode: 'split', icon: 'columns' },
] as const;

/** Before/after code diff with unified and side-by-side modes. */
export function DiffView({
  before,
  after,
  filename,
  lang = 'text',
  mode: initialMode = 'unified',
  className,
  ...rest
}: DiffViewProps) {
  const [mode, setMode] = useState<DiffMode>(initialMode);
  const rows = useMemo(() => diffLines(before, after), [before, after]);
  const split = useMemo(() => splitRows(rows), [rows]);
  const adds = rows.filter((r) => r.type === 'add').length;
  const dels = rows.filter((r) => r.type === 'del').length;
  // Diff rows are positional; index keys are correct here.
  /* eslint-disable react-x/no-array-index-key */
  return (
    <div className={cx('r10-diff', className)} {...rest}>
      <div className="r10-diff__bar">
        <span className="r10-diff__file">
          <Icon name="git-diff" size={14} />
          {filename}
        </span>
        <span className="r10-diff__stat">
          <span className="r10-diff__add">+{adds}</span>
          <span className="r10-diff__del">−{dels}</span>
        </span>
        <span className="r10-diff__sp" />
        <div className="r10-diff__modes" role="group" aria-label="Diff layout">
          {MODES.map((m) => (
            <button
              key={m.mode}
              type="button"
              aria-pressed={mode === m.mode}
              className={cx('r10-diff__mode', mode === m.mode && 'r10-diff__mode--on')}
              onClick={() => {
                setMode(m.mode);
              }}
            >
              <Icon name={m.icon} size={12} />
              {m.mode}
            </button>
          ))}
        </div>
      </div>
      {/* Focusable so wide diffs can be scrolled with the keyboard (axe: scrollable-region-focusable). */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="r10-diff__body" tabIndex={0}>
        {mode === 'unified' ? (
          rows.map((r, i) => (
            <Row key={i} row={r} n={lineNo(r, r.type === 'del' ? 'a' : 'b')} lang={lang} />
          ))
        ) : (
          <div className="r10-diff__split">
            <div>
              {split.left.map((r, i) => (
                <Row key={i} row={r} n={r === null ? undefined : lineNo(r, 'a')} lang={lang} />
              ))}
            </div>
            <div>
              {split.right.map((r, i) => (
                <Row key={i} row={r} n={r === null ? undefined : lineNo(r, 'b')} lang={lang} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
  /* eslint-enable react-x/no-array-index-key */
}
