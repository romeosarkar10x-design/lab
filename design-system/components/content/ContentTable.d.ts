import React from 'react';

export interface TableColumn {
  label: string;
  /** Right-align + tabular-nums this column. */
  numeric?: boolean;
}

export interface ContentTableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Column headers — strings or { label, numeric }. */
  columns?: (string | TableColumn)[];
  /** Row cells (ReactNode allowed per cell). */
  rows?: React.ReactNode[][];
  /** Alternating row shading. */
  zebra?: boolean;
}

/** Styled data table with mono headers and hover rows. */
export function ContentTable(props: ContentTableProps): JSX.Element;
