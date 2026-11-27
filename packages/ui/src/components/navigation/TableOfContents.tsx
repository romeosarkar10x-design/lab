import { useEffect, useState, type ComponentProps, type MouseEvent } from 'react';

import { cx } from '../../lib/cx.ts';
import type { TocItem } from '../../schemas/navigation.ts';
import './TableOfContents.css';

export type { TocItem } from '../../schemas/navigation.ts';

export interface TableOfContentsProps extends Omit<
  ComponentProps<'nav'>,
  'children' | 'onSelect' | 'title'
> {
  readonly items: readonly TocItem[];
  /** Controlled active id — disables built-in scroll-spy when set. */
  readonly activeId?: string;
  /** Scroll offset (sticky header height). Default 80. */
  readonly offset?: number;
  /** Scroll container (element or CSS selector). Default: window. */
  readonly scrollContainer?: HTMLElement | string;
  /** Heading above the list. Pass `null` to hide. */
  readonly title?: string | null;
  readonly onSelect?: (item: TocItem) => void;
}

function resolveContainer(sc: HTMLElement | string | undefined): HTMLElement | null {
  if (sc === undefined) return null;
  return typeof sc === 'string' ? document.querySelector<HTMLElement>(sc) : sc;
}

/** Last heading whose top has scrolled past `offset`; first item when none have. Pure over the DOM. */
export function spyActive(items: readonly TocItem[], offset: number): string | undefined {
  let cur = items[0]?.id;
  for (const it of items) {
    const el = document.getElementById(it.id);
    if (el === null) continue;
    if (el.getBoundingClientRect().top <= offset + 14) cur = it.id;
    else break;
  }
  return cur;
}

/** Right-rail table of contents with scroll-spy highlighting. */
export function TableOfContents({
  items,
  activeId,
  offset = 80,
  scrollContainer,
  title = 'On this page',
  onSelect,
  className,
  ...rest
}: TableOfContentsProps) {
  const [spied, setSpied] = useState<string | undefined>(items[0]?.id);
  const active = activeId ?? spied;

  useEffect(() => {
    if (activeId !== undefined) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setSpied(spyActive(items, offset));
      });
    };
    const target: HTMLElement | Window = resolveContainer(scrollContainer) ?? window;
    target.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      target.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items, activeId, offset, scrollContainer]);

  const onClick = (e: MouseEvent<HTMLAnchorElement>, it: TocItem) => {
    const el = document.getElementById(it.id);
    if (el === null) return;
    e.preventDefault();
    const cont = resolveContainer(scrollContainer);
    if (cont === null) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth',
      });
    } else {
      const top =
        el.getBoundingClientRect().top - cont.getBoundingClientRect().top + cont.scrollTop - offset;
      cont.scrollTo({ top, behavior: 'smooth' });
    }
    setSpied(it.id);
    onSelect?.(it);
  };

  return (
    <nav className={cx('r10-toc', className)} aria-label="Table of contents" {...rest}>
      {title !== null && <p className="r10-toc__title">{title}</p>}
      <ul className="r10-toc__list">
        {items.map((it) => (
          <li className="r10-toc__item" key={it.id}>
            <a
              href={`#${it.id}`}
              className={cx(
                'r10-toc__link',
                (it.depth ?? 2) >= 3 && 'r10-toc__link--d3',
                active === it.id && 'r10-toc__link--active',
              )}
              {...(active === it.id ? { 'aria-current': 'location' } : {})}
              onClick={(e) => {
                onClick(e, it);
              }}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
