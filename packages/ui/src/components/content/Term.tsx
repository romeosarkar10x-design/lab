import { useId, type ComponentProps, type ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon } from '../core/Icon.tsx';
import './Term.css';

export type TermProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** Definition shown in the popover. */
  readonly def: ReactNode;
  /** Optional "read more" link. */
  readonly href?: string;
} & (
    | {
        /** Canonical term (popover heading). Defaults to children. */
        readonly term: string;
        readonly children?: ReactNode;
      }
    | { readonly term?: string; readonly children: ReactNode }
  );

/** Inline glossary term: dotted underline, definition on hover/focus. */
export function Term({ term, def, href, children, className, ...rest }: TermProps) {
  const popId = useId();
  return (
    <span className={cx('r10-pop-host', className)} {...rest}>
      {/* Focusable so keyboard users can reveal the definition. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <span className="r10-term-w" tabIndex={0} aria-describedby={popId}>
        {children ?? term}
      </span>
      <span className="r10-pop" role="tooltip" id={popId}>
        <span className="r10-pop__h">
          <Icon name="book-open" size={11} />
          glossary
        </span>
        <span className="r10-term-pop__t" style={{ display: 'block' }}>
          {term ?? children}
        </span>
        {def}
        {href !== undefined && (
          <a className="r10-term-pop__more" href={href} style={{ display: 'flex' }}>
            read more <Icon name="arrow-right" size={11} />
          </a>
        )}
      </span>
    </span>
  );
}
