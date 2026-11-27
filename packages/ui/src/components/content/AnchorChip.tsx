import type { ComponentProps, KeyboardEvent, MouseEvent, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import type { AnchorKind } from '../../schemas/anchor.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import './AnchorChip.css';

const KIND_ICON = {
  lines: 'code',
  text: 'highlight',
  block: 'pilcrow',
  heading: 'hash',
  row: 'table',
  figure: 'chart-bar',
} as const satisfies Record<AnchorKind, IconName>;

export interface AnchorChipProps extends Omit<
  ComponentProps<'div'>,
  'onClick' | 'role' | 'tabIndex' | 'children'
> {
  readonly kind?: AnchorKind;
  /** e.g. "rope.ts · L8–L11" or "§ why a rope?". */
  readonly label: ReactNode;
  /** Quoted excerpt (code lines render monospace). */
  readonly quote?: string | undefined;
  /** Jump to the anchored spot. Makes the chip a keyboard-operable button. */
  readonly onClick?:
    ((e: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) => void) | undefined;
  /** Show a remove button (composer use). */
  readonly onRemove?: (() => void) | undefined;
}

/**
 * A reference to a spot in the post — code lines, a text highlight, a block, a heading,
 * a table row. Used in comments ("this comment points at…") and the composer.
 */
export function AnchorChip({
  kind = 'text',
  label,
  quote,
  onClick,
  onRemove,
  className,
  ...rest
}: AnchorChipProps) {
  const content = (
    <>
      <span className="r10-anc__k">
        <Icon name={KIND_ICON[kind]} size={12} />
        {label}
        {onClick !== undefined && onRemove === undefined && (
          <span className="r10-anc__go">
            jump <Icon name="arrow-up-right" size={11} />
          </span>
        )}
      </span>
      {quote !== undefined && quote !== '' && (
        <span className={cx('r10-anc__q', kind === 'lines' && 'r10-anc__q--code')}>
          {kind === 'lines' ? quote : `“${quote}”`}
        </span>
      )}
      {onRemove !== undefined && (
        <button
          type="button"
          className="r10-anc__x"
          aria-label="Remove reference"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          <Icon name="x" size={12} />
        </button>
      )}
    </>
  );
  if (onClick === undefined) {
    return (
      <div {...rest} className={cx('r10-anc', className)}>
        {content}
      </div>
    );
  }
  return (
    <div
      {...rest}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        rest.onKeyDown?.(e);
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(e);
        }
      }}
      className={cx('r10-anc', className)}
    >
      {content}
    </div>
  );
}
