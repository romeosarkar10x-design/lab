import type { ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import './Badge.css';

export const BADGE_VARIANTS = [
  'default',
  'accent',
  'solid',
  'success',
  'warning',
  'danger',
  'info',
] as const;
export type BadgeVariant = (typeof BADGE_VARIANTS)[number];

export interface BadgeProps extends ComponentProps<'span'> {
  readonly variant?: BadgeVariant;
  /** Leading status dot. */
  readonly dot?: boolean;
}

/** Compact status label. */
export function Badge({
  children,
  variant = 'default',
  dot = false,
  className,
  ...rest
}: BadgeProps) {
  return (
    <span className={cx('r10-badge', `r10-badge--${variant}`, className)} {...rest}>
      {dot && <span className="r10-badge__dot" />}
      {children}
    </span>
  );
}
