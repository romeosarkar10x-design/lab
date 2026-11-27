import React from 'react';

export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Tooltip text. */
  label: React.ReactNode;
  /** Optional shortcut hint shown dimmed after the label. */
  shortcut?: string;
  side?: 'top' | 'bottom';
}

/** CSS hover/focus tooltip. Wrap a focusable trigger as `children`. */
export function Tooltip(props: TooltipProps): JSX.Element;
