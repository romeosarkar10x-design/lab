import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'solid' | 'success' | 'warning' | 'danger' | 'info';
  /** Leading status dot. */
  dot?: boolean;
}

/** Compact uppercase status label. */
export function Badge(props: BadgeProps): JSX.Element;
