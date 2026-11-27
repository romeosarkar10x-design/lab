import React from 'react';

export interface SearchBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  placeholder?: string;
  /** Shortcut hint rendered as keycaps, e.g. "Cmd+K". Pass '' to hide. */
  shortcut?: string;
  /** Controlled value — providing `onChange` switches it to a live input. */
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Focused/active styling (e.g. while palette is open). */
  open?: boolean;
}

/** Header search — command-palette trigger by default, live input with `onChange`. */
export function SearchBar(props: SearchBarProps): JSX.Element;
