import type { ComponentProps, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import './ContentTable.css';

export interface TableColumn {
  readonly label: string;
  /** Right-align + tabular-nums this column. */
  readonly numeric?: boolean | undefined;
}

/** Header cell: a bare label or a column spec. */
export type TableColumnInput = string | TableColumn;

const toColumn = (c: TableColumnInput): TableColumn => (typeof c === 'string' ? { label: c } : c);

interface ContentTableBaseProps extends Omit<ComponentProps<'table'>, 'children'> {
  /** Alternating row shading. */
  readonly zebra?: boolean;
}

/** Data-driven (`columns` + `rows`) or free-form (`children` thead/tbody), never both. */
export type ContentTableProps = ContentTableBaseProps &
  (
    | {
        /** Column headers — strings or `{ label, numeric }`. */
        readonly columns: readonly TableColumnInput[];
        /** Row cells (ReactNode allowed per cell). */
        readonly rows: readonly (readonly ReactNode[])[];
        readonly children?: never;
      }
    | { readonly columns?: never; readonly rows?: never; readonly children: ReactNode }
  );

/** Styled data table with mono headers and hover rows. */
export function ContentTable({
  columns,
  rows,
  zebra = false,
  children,
  className,
  ...rest
}: ContentTableProps) {
  const cols = columns?.map(toColumn);
  const numClass = (ci: number) => (cols?.[ci]?.numeric === true ? 'r10-num' : undefined);
  return (
    <div className="r10-table-wrap">
      <table className={cx('r10-table', zebra && 'r10-table--zebra', className)} {...rest}>
        {cols !== undefined && (
          <thead>
            <tr>
              {cols.map((c, i) => (
                <th key={`${String(i)}-${c.label}`} className={numClass(i)}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
        )}
        {rows !== undefined && (
          <tbody>
            {rows.map((r, ri) => (
              // Rows have no identity beyond position.
              // eslint-disable-next-line react-x/no-array-index-key
              <tr key={ri}>
                {r.map((cell, ci) => (
                  // eslint-disable-next-line react-x/no-array-index-key
                  <td key={ci} className={numClass(ci)}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        )}
        {children}
      </table>
    </div>
  );
}
