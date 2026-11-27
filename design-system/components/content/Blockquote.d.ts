import React from 'react';

export interface BlockquoteProps extends React.HTMLAttributes<HTMLQuoteElement> {
  /** Citation/author line under the quote. */
  cite?: React.ReactNode;
  variant?: 'accent' | 'plain';
}

/** Pull-quote with a Signal rule and optional citation. */
export function Blockquote(props: BlockquoteProps): JSX.Element;
