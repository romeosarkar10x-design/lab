import React from 'react';

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Wordmark font-size in px; mark scales with it. Default 22. */
  size?: number;
  /** Show the "romeosarkar10x-lab" wordmark beside the mark. Default true. */
  wordmark?: boolean;
}

/** Flask mark + wordmark lockup; outline inherits `currentColor`. */
export function Logo(props: LogoProps): JSX.Element;
