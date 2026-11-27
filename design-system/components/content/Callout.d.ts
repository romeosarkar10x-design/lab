import React from 'react';

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'note' | 'tip' | 'info' | 'warning' | 'danger';
  /** Heading; defaults per-variant. Pass `null` to hide. */
  title?: string | null;
  /** Override the variant's icon (registry name). */
  icon?: string;
}

/** Admonition / callout box for asides, tips, warnings. */
export function Callout(props: CalloutProps): JSX.Element;
