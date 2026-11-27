import { useId, type ComponentProps, type ReactElement, type ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import './Tooltip.css';

export interface TooltipProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Tooltip text. */
  readonly label: ReactNode;
  /** Optional shortcut hint shown dimmed after the label. */
  readonly shortcut?: string;
  readonly side?: 'top' | 'bottom';
  /** A single focusable trigger (button, link…). */
  readonly children: ReactElement;
}

/** CSS hover/focus tooltip. Wrap a focusable trigger as `children`. */
export function Tooltip({
  label,
  shortcut,
  side = 'top',
  children,
  className,
  ...rest
}: TooltipProps) {
  const id = useId();
  return (
    <span
      className={cx('r10-tip', side === 'bottom' && 'r10-tip--bottom', className)}
      aria-describedby={id}
      {...rest}
    >
      {children}
      <span className="r10-tip__pop" role="tooltip" id={id}>
        {label}
        {shortcut !== undefined && <span className="r10-tip__kbd">{shortcut}</span>}
      </span>
    </span>
  );
}
