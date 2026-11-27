import type { ComponentProps, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import './Tag.css';

interface TagOwnProps {
  /** Optional post count shown after the label (archive lists). */
  readonly count?: number;
  /** Selected/filter-applied appearance. */
  readonly active?: boolean;
  readonly size?: 'sm' | 'md';
  readonly className?: string;
  readonly children?: ReactNode;
}

export type TagProps =
  | (TagOwnProps &
      Omit<ComponentProps<'a'>, keyof TagOwnProps> & {
        /** Element type — default `'a'`. */
        readonly as?: 'a';
      })
  | (TagOwnProps & Omit<ComponentProps<'button'>, keyof TagOwnProps> & { readonly as: 'button' })
  | (TagOwnProps & Omit<ComponentProps<'span'>, keyof TagOwnProps> & { readonly as: 'span' });

function domProps<P extends TagOwnProps & { readonly as?: string }>({
  count: _count,
  active: _active,
  size: _size,
  as: _as,
  className: _className,
  children: _children,
  ...rest
}: P) {
  return rest;
}

/** Topic tag / filter chip. Renders a Signal `#`. Pass `count` for archive lists. */
export function Tag(props: TagProps) {
  const { count, active = false, size = 'md', className, children } = props;
  const cls = cx('r10-tag', active && 'r10-tag--active', size === 'sm' && 'r10-tag--sm', className);
  const content = (
    <>
      <span className="r10-tag__hash">#</span>
      {children}
      {count !== undefined && <span className="r10-tag__count">{count}</span>}
    </>
  );
  if (props.as === 'button') {
    return (
      <button type="button" {...domProps(props)} className={cls}>
        {content}
      </button>
    );
  }
  if (props.as === 'span') {
    return (
      <span {...domProps(props)} className={cls}>
        {content}
      </span>
    );
  }
  return (
    <a {...domProps(props)} className={cls}>
      {content}
    </a>
  );
}
