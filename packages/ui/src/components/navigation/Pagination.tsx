import type { ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import type { PagerPost } from '../../schemas/navigation.ts';
import { Icon } from '../core/Icon.tsx';
import './Pagination.css';

export type { PagerPost } from '../../schemas/navigation.ts';

export interface PaginationProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** Previous post — omit to render an empty slot. */
  readonly prev?: PagerPost;
  /** Next post — omit to render an empty slot. */
  readonly next?: PagerPost;
}

function Card({
  post,
  dir,
}: {
  readonly post: PagerPost | undefined;
  readonly dir: 'prev' | 'next';
}) {
  if (post === undefined)
    return <span className="r10-pager__card r10-pager__card--empty" aria-hidden="true" />;
  const isNext = dir === 'next';
  return (
    <a
      className={cx('r10-pager__card', isNext && 'r10-pager__card--next')}
      href={post.href ?? '#'}
      rel={dir}
    >
      <span className="r10-pager__dir">
        <Icon name={isNext ? 'arrow-right' : 'arrow-left'} size={13} />
        {isNext ? 'next' : 'previous'}
      </span>
      <span className="r10-pager__title">{post.title}</span>
    </a>
  );
}

/** Previous/next article navigation footer (two cards). */
export function Pagination({ prev, next, className, ...rest }: PaginationProps) {
  return (
    <nav className={cx('r10-pager', className)} aria-label="Post navigation" {...rest}>
      <Card post={prev} dir="prev" />
      <Card post={next} dir="next" />
    </nav>
  );
}
