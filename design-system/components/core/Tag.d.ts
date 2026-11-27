import React from 'react';

export interface TagProps extends React.HTMLAttributes<HTMLElement> {
  /** Optional post count shown after the label (archive lists). */
  count?: number;
  /** Selected/filter-applied appearance. */
  active?: boolean;
  size?: 'sm' | 'md';
  /** Element type — default 'a'. */
  as?: any;
}

/** Topic tag / filter chip with a Signal `#`. */
export function Tag(props: TagProps): JSX.Element;
