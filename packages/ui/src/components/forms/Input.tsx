import { useId, type ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import './Input.css';

export interface InputProps extends Omit<ComponentProps<'input'>, 'size'> {
  /** Mono uppercase label above the field. */
  readonly label?: string;
  /** Leading icon inside the field. */
  readonly leadingIcon?: IconName;
  /** Hint / error message below the field. */
  readonly hint?: string;
  /** Error styling (red border + red hint) and `aria-invalid`. */
  readonly error?: boolean;
  readonly size?: 'sm' | 'md';
}

/** Text field with label, optional icon, and hint/error line. */
export function Input({
  label,
  leadingIcon,
  hint,
  error = false,
  size = 'md',
  className,
  id,
  ...rest
}: InputProps) {
  const autoId = useId();
  const fid = id ?? autoId;
  const hintId = `${fid}-hint`;
  return (
    <div className="r10-field">
      {label !== undefined && (
        <label className="r10-field__label" htmlFor={fid}>
          {label}
        </label>
      )}
      <div className="r10-inputwrap">
        {leadingIcon !== undefined && (
          <span className="r10-inputwrap__icon">
            <Icon name={leadingIcon} size={16} />
          </span>
        )}
        <input
          id={fid}
          className={cx(
            'r10-input',
            leadingIcon !== undefined && 'r10-input--icon',
            size === 'sm' && 'r10-input--sm',
            error && 'r10-input--error',
            className,
          )}
          {...(hint === undefined ? {} : { 'aria-describedby': hintId })}
          {...(error ? { 'aria-invalid': true } : {})}
          {...rest}
        />
      </div>
      {hint !== undefined && (
        <span id={hintId} className={cx('r10-field__hint', error && 'r10-field__hint--error')}>
          {hint}
        </span>
      )}
    </div>
  );
}
