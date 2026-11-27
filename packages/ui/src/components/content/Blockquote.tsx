import type { ComponentProps, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import './Blockquote.css';

export interface BlockquoteProps extends Omit<ComponentProps<'blockquote'>, 'cite'> {
  /** Citation/author line under the quote. */
  readonly cite?: ReactNode;
  readonly variant?: 'accent' | 'plain';
}

/** Pull-quote / blockquote with a Signal rule and optional citation. */
export function Blockquote({
  children,
  cite,
  variant = 'accent',
  className,
  ...rest
}: BlockquoteProps) {
  return (
    <blockquote
      className={cx('r10-quote', variant === 'plain' && 'r10-quote--plain', className)}
      {...rest}
    >
      <div className="r10-quote__body">{children}</div>
      {cite !== undefined && <footer className="r10-quote__cite">{cite}</footer>}
    </blockquote>
  );
}
