import React from 'react';

export interface PagerPost {
  title: string;
  href?: string;
}

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  /** Previous post — omit to render an empty slot. */
  prev?: PagerPost;
  /** Next post — omit to render an empty slot. */
  next?: PagerPost;
}

/** Previous/next article navigation footer (two cards). */
export function Pagination(props: PaginationProps): JSX.Element;
