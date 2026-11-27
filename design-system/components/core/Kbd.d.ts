import React from 'react';

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /** `+`-joined shortcut, e.g. "Cmd+K" — renders separate keycaps. */
  keys?: string;
}

/** Keyboard keycap, single or chorded. */
export function Kbd(props: KbdProps): JSX.Element;
