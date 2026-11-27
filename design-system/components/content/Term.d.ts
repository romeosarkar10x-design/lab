import React from 'react';

export interface TermProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Canonical term (popover heading). Defaults to children. */
  term?: string;
  /** Definition shown in the popover. */
  def: React.ReactNode;
  /** Optional "read more" link. */
  href?: string;
}

/** Inline glossary term with hover/focus definition. */
export function Term(props: TermProps): JSX.Element;
