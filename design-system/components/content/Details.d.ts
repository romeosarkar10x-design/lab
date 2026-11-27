import React from 'react';

export interface DetailsProps extends React.DetailsHTMLAttributes<HTMLDetailsElement> {
  summary: React.ReactNode;
  /** Right-aligned mono note in the summary row, e.g. "3 min". */
  meta?: React.ReactNode;
  defaultOpen?: boolean;
}

/** Collapsible section for proofs, derivations and long asides. */
export function Details(props: DetailsProps): JSX.Element;
