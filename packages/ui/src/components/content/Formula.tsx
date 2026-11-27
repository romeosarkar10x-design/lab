import { useMemo, type ComponentProps, type ReactNode } from 'react';

import { assertNever } from '../../lib/assert.ts';
import { cx } from '../../lib/cx.ts';
import { describeTexError, parseTex, type TexNode } from './tex.ts';
import './Formula.css';

export interface FormulaProps extends Omit<ComponentProps<'span'>, 'children' | 'ref'> {
  /** TeX subset: \frac{a}{b} \sqrt{x} x^2 x_{i} \log \lfloor \le \Theta greek letters, {groups}. */
  readonly tex: string;
  /** Display (centered, framed) instead of inline. */
  readonly block?: boolean;
  /** Equation number shown on the right in block mode. */
  readonly number?: number | string;
}

function renderNodes(nodes: readonly TexNode[]): ReactNode[] {
  // Index keys are stable: the list is derived purely from `tex`.
  return nodes.map((n, i) => renderNode(n, i));
}

function renderNode(n: TexNode, key: number): ReactNode {
  switch (n.kind) {
    case 'var':
      return <i key={key}>{n.text}</i>;
    case 'op':
      return (
        <span className="r10-fx__op" key={key}>
          {n.text}
        </span>
      );
    case 'sym':
      return <span key={key}>{n.text}</span>;
    case 'fn':
      return (
        <span className="r10-fx__fn" key={key}>
          {n.name}
        </span>
      );
    case 'big':
      return (
        <span className="r10-fx__big" key={key}>
          {n.text}
        </span>
      );
    case 'text':
      return (
        <span key={key} style={{ fontStyle: 'normal' }}>
          {renderNodes(n.body)}
        </span>
      );
    case 'group':
      return <span key={key}>{renderNodes(n.body)}</span>;
    case 'sqrt':
      return (
        <span className="r10-fx__sq" key={key}>
          √<span>{renderNodes(n.body)}</span>
        </span>
      );
    case 'sup':
      return <sup key={key}>{renderNodes(n.body)}</sup>;
    case 'sub':
      return <sub key={key}>{renderNodes(n.body)}</sub>;
    case 'frac':
      return (
        <span className="r10-fx__fr" key={key}>
          <span>{renderNodes(n.num)}</span>
          <span>{renderNodes(n.den)}</span>
        </span>
      );
    default:
      return assertNever(n, 'Unknown TeX node');
  }
}

/**
 * Math formula from a small TeX subset. Inline by default; `block` centers it with an optional
 * equation number. Malformed input renders the raw source with `data-error` instead of throwing.
 */
export function Formula({ tex, block = false, number, className, ...rest }: FormulaProps) {
  const parsed = useMemo(() => parseTex(tex), [tex]);
  const Tag = block ? 'div' : 'span';
  return parsed.match(
    (nodes) => (
      <Tag
        className={cx('r10-fx', block && 'r10-fx--block', className)}
        role="math"
        aria-label={tex}
        {...rest}
      >
        <span>{renderNodes(nodes)}</span>
        {block && number !== undefined && <span className="r10-fx__no">({number})</span>}
      </Tag>
    ),
    (e) => (
      <Tag
        className={cx('r10-fx', block && 'r10-fx--block', className)}
        data-error={describeTexError(e)}
        title={describeTexError(e)}
        {...rest}
      >
        <code>{tex}</code>
      </Tag>
    ),
  );
}
