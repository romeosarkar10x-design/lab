import React from 'react';

export interface DiffViewProps extends React.HTMLAttributes<HTMLDivElement> {
  before: string;
  after: string;
  filename?: string;
  lang?: string;
  /** Initial mode; the user can toggle. Default 'unified'. */
  mode?: 'unified' | 'split';
}

/** Before/after code diff with unified and side-by-side modes. */
export function DiffView(props: DiffViewProps): JSX.Element;
export function diffLines(before: string, after: string): { type: 'eq' | 'add' | 'del'; a?: number; b?: number; text: string }[];
