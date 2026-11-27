import { Fragment, type ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import type { CrumbItem } from '../../schemas/navigation.ts';
import { Icon } from '../core/Icon.tsx';
import './Breadcrumb.css';

export type { CrumbItem } from '../../schemas/navigation.ts';

export interface BreadcrumbProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** Trail items — the last is the current page. At least one. */
  readonly items: readonly [CrumbItem, ...CrumbItem[]];
}

/** Monospace breadcrumb trail with chevron separators. */
export function Breadcrumb({ items, className, ...rest }: BreadcrumbProps) {
  return (
    <nav className={cx('r10-crumb', className)} aria-label="Breadcrumb" {...rest}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <Fragment key={`${String(i)}-${it.label}`}>
            {last ? (
              <span className="r10-crumb__current" aria-current="page">
                {it.label}
              </span>
            ) : (
              <a className="r10-crumb__link" href={it.href ?? '#'}>
                {it.icon !== undefined && <Icon name={it.icon} size={13} />}
                {it.label}
              </a>
            )}
            {!last && (
              <span className="r10-crumb__sep">
                <Icon name="chevron-right" size={13} />
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
