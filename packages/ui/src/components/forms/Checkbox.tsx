import type { ComponentProps, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { useControllable } from '../../lib/useControllable.ts';
import { Icon } from '../core/Icon.tsx';
import './Checkbox.css';

export interface CheckboxProps extends Omit<
  ComponentProps<'label'>,
  'onChange' | 'children' | 'defaultChecked'
> {
  /** Controlled state. Omit for uncontrolled. */
  readonly checked?: boolean;
  readonly defaultChecked?: boolean;
  readonly onChange?: (checked: boolean) => void;
  readonly label?: ReactNode;
  /** Strike through the label when checked. Default true. */
  readonly strike?: boolean;
  readonly disabled?: boolean;
}

/** Checkbox with accent fill; strikes its label when checked (task-list style). */
export function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  label,
  strike = true,
  disabled = false,
  className,
  ...rest
}: CheckboxProps) {
  const [on, set] = useControllable(checked, defaultChecked, onChange);
  return (
    <label
      className={cx(
        'r10-chk',
        on && 'r10-chk--on',
        !strike && 'r10-chk--plain',
        disabled && 'r10-chk--dis',
        className,
      )}
      {...rest}
    >
      <input
        type="checkbox"
        checked={on}
        disabled={disabled}
        onChange={(e) => {
          set(e.target.checked);
        }}
      />
      <span className="r10-chk__box">{on && <Icon name="check" size={12} strokeWidth={3} />}</span>
      {label !== undefined && <span className="r10-chk__l">{label}</span>}
    </label>
  );
}
