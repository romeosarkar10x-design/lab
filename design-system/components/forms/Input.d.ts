import React from 'react';
import { IconName } from '../core/Icon';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Mono uppercase label above the field. */
  label?: string;
  /** Leading icon (registry name) inside the field. */
  leadingIcon?: IconName;
  /** Hint / error message below the field. */
  hint?: string;
  /** Error styling (red border + red hint). */
  error?: boolean;
  size?: 'sm' | 'md';
}

/** Text field with label, optional icon, and hint/error line. */
export function Input(props: InputProps): JSX.Element;
