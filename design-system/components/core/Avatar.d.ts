import React from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image URL; falls back to initials when absent. */
  src?: string;
  /** Full name — drives initials + alt text. */
  name?: string;
  /** Diameter in px. Default 32. */
  size?: number;
  /** Signal accent ring. */
  ring?: boolean;
  /** Rounded-square instead of circle. */
  square?: boolean;
}

/** Circular/square avatar with initials fallback. */
export function Avatar(props: AvatarProps): JSX.Element;
