import type { ComponentProps, MouseEvent, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import './SidebarNav.css';

export interface SidebarItem {
  readonly label: string;
  readonly href?: string | undefined;
  readonly icon?: IconName | undefined;
  /** Trailing meta (date, count). */
  readonly meta?: ReactNode | undefined;
  readonly active?: boolean | undefined;
}

export interface SidebarSection {
  readonly label?: string | undefined;
  readonly count?: number | undefined;
  readonly items: readonly SidebarItem[];
}

export interface SidebarNavProps extends Omit<ComponentProps<'nav'>, 'children'> {
  readonly sections: readonly SidebarSection[];
  /** Intercept navigation (SPA routing). Call `e.preventDefault()` to stop the link. */
  readonly onNavigate?: (item: SidebarItem, e: MouseEvent<HTMLAnchorElement>) => void;
}

/** Left explorer sidebar — grouped, with active state + trailing meta. */
export function SidebarNav({ sections, onNavigate, className, ...rest }: SidebarNavProps) {
  return (
    <nav className={cx('r10-sidenav', className)} {...rest}>
      {sections.map((sec, si) => (
        <div className="r10-sidenav__group" key={sec.label ?? `section-${String(si)}`}>
          {sec.label !== undefined && (
            <div className="r10-sidenav__label">
              {sec.label}
              {sec.count !== undefined && <span className="r10-sidenav__count">{sec.count}</span>}
            </div>
          )}
          {sec.items.map((it) => (
            <a
              key={`${it.href ?? ''}|${it.label}`}
              href={it.href ?? '#'}
              className={cx('r10-sidenav__item', it.active === true && 'r10-sidenav__item--active')}
              {...(it.active === true ? { 'aria-current': 'page' } : {})}
              {...(onNavigate === undefined
                ? {}
                : {
                    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
                      onNavigate(it, e);
                    },
                  })}
            >
              {it.icon !== undefined && (
                <span className="r10-sidenav__ico">
                  <Icon name={it.icon} size={15} />
                </span>
              )}
              <span className="r10-sidenav__txt">{it.label}</span>
              {it.meta !== undefined && <span className="r10-sidenav__meta">{it.meta}</span>}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}
