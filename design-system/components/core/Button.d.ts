import React from 'react';
import { IconName } from './Icon';

/**
 * @startingPoint section="Core" subtitle="Mono-label action button, 4 intents" viewport="700x200"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Leading icon (registry name). */
  leadingIcon?: IconName;
  /** Trailing icon (registry name). */
  trailingIcon?: IconName;
  /** Brutalist hard-offset shadow; press translates into it. */
  hard?: boolean;
  /** Full-width. */
  block?: boolean;
  /** Render as another element (e.g. 'a'). Default 'button'. */
  as?: any;
}

/** Primary action control with a monospace label. */
export function Button(props: ButtonProps): JSX.Element;
