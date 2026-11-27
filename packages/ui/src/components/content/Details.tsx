import type { ComponentProps, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon } from '../core/Icon.tsx';
import './Details.css';

export interface DetailsProps extends Omit<ComponentProps<'details'>, 'open'> {
  readonly summary: ReactNode;
  /** Right-aligned mono note in the summary row, e.g. "3 min". */
  readonly meta?: ReactNode;
  readonly defaultOpen?: boolean;
}

/** Collapsible section (native `<details>`) for proofs, derivations, long asides. */
export function Details({
  summary,
  meta,
  defaultOpen = false,
  children,
  className,
  ...rest
}: DetailsProps) {
  return (
    <details
      className={cx('r10-det', className)}
      {...(defaultOpen ? { open: true } : {})}
      {...rest}
    >
      <summary>
        <Icon name="chevron-right" size={15} className="r10-det__chev" />
        {summary}
        {meta !== undefined && <span className="r10-det__meta">{meta}</span>}
      </summary>
      <div className="r10-det__body">{children}</div>
    </details>
  );
}
