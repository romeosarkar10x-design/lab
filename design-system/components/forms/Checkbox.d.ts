import React from 'react';

export interface CheckboxProps extends Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  /** Strike through the label when checked. Default true. */
  strike?: boolean;
  disabled?: boolean;
}

/** Checkbox with accent fill; strikes its label when checked (task-list style). */
export function Checkbox(props: CheckboxProps): JSX.Element;
