import React from 'react';

export interface FootnoteProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Footnote number; links to `#fn-{n}` in a FootnoteList. */
  n: number;
  /** Note content shown in the hover preview. */
  children?: React.ReactNode;
}
export interface FootnoteListProps extends React.HTMLAttributes<HTMLElement> {
  notes: { n: number; content: React.ReactNode }[];
  title?: string;
}

/** Superscript footnote reference with hover preview. */
export function Footnote(props: FootnoteProps): JSX.Element;
/** End-of-post notes list with back-links. */
export function FootnoteList(props: FootnoteListProps): JSX.Element;
