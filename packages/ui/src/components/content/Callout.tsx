import type { ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import './Callout.css';

export const CALLOUT_VARIANTS = ['note', 'tip', 'info', 'warning', 'danger'] as const;
export type CalloutVariant = (typeof CALLOUT_VARIANTS)[number];

const VARIANT = {
  note: { icon: 'info', title: 'Note' },
  tip: { icon: 'lightbulb', title: 'Tip' },
  info: { icon: 'info', title: 'Info' },
  warning: { icon: 'alert-triangle', title: 'Warning' },
  danger: { icon: 'alert-circle', title: 'Caution' },
} as const satisfies Record<CalloutVariant, { icon: IconName; title: string }>;

export interface CalloutProps extends Omit<ComponentProps<'div'>, 'title'> {
  readonly variant?: CalloutVariant;
  /** Heading; defaults per-variant. Pass `null` to hide. */
  readonly title?: string | null;
  /** Override the variant's icon. */
  readonly icon?: IconName;
}

/** Admonition / callout box — note · tip · info · warning · danger. */
export function Callout({
  variant = 'note',
  title,
  icon,
  children,
  className,
  ...rest
}: CalloutProps) {
  const cfg = VARIANT[variant];
  return (
    <div className={cx('r10-callout', `r10-callout--${variant}`, className)} {...rest}>
      <span className="r10-callout__icon">
        <Icon name={icon ?? cfg.icon} size={18} />
      </span>
      <div className="r10-callout__body">
        {title !== null && <p className="r10-callout__title">{title ?? cfg.title}</p>}
        <div className="r10-callout__content">{children}</div>
      </div>
    </div>
  );
}
