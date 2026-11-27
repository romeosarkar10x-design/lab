import { useEffect, type ComponentProps, type ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import './Toast.css';

interface ToastBaseProps extends Omit<ComponentProps<'div'>, 'children' | 'role'> {
  readonly message: ReactNode;
  /** Mono detail after the message, e.g. the copied URL fragment. */
  readonly detail?: string;
  readonly icon?: IconName;
  readonly onClose?: () => void;
  /** Auto-dismiss ms (needs `onClose`); 0 keeps it. Default 4000. */
  readonly duration?: number;
  /** Render in flow (for showcases) instead of fixed bottom-center. */
  readonly inline?: boolean;
}

/** An action button needs both its label and its handler. */
export type ToastProps = ToastBaseProps &
  (
    | { readonly action: string; readonly onAction: () => void }
    | { readonly action?: never; readonly onAction?: never }
  );

/** Transient confirmation ("link copied") with optional action. */
export function Toast({
  message,
  detail,
  icon = 'check',
  action,
  onAction,
  onClose,
  duration = 4000,
  inline = false,
  className,
  ...rest
}: ToastProps) {
  useEffect(() => {
    if (duration === 0 || onClose === undefined) return;
    const t = setTimeout(onClose, duration);
    return () => {
      clearTimeout(t);
    };
  }, [duration, onClose, message]);
  return (
    <div
      role="status"
      className={cx('r10-toast', inline && 'r10-toast--inline', className)}
      {...rest}
    >
      <span className="r10-toast__ic">
        <Icon name={icon} size={16} />
      </span>
      <span className="r10-toast__m">
        {message}
        {detail !== undefined && <code>{detail}</code>}
      </span>
      {action !== undefined && (
        <button type="button" className="r10-toast__a" onClick={onAction}>
          {action}
        </button>
      )}
      {onClose !== undefined && (
        <button type="button" className="r10-toast__x" onClick={onClose} aria-label="Dismiss">
          <Icon name="x" size={14} />
        </button>
      )}
    </div>
  );
}
