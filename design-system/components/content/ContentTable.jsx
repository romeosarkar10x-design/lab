import React from 'react';

const CSS = `
.r10-table-wrap{overflow-x:auto;border:1px solid var(--border);border-radius:var(--radius-md);
  box-shadow:var(--shadow-sm);background:var(--surface);}
.r10-table{width:100%;border-collapse:collapse;font-family:var(--font-sans);font-size:14px;}
.r10-table thead th{font-family:var(--font-mono);font-size:10.5px;text-transform:uppercase;
  letter-spacing:.1em;font-weight:600;color:var(--text-subtle);text-align:left;
  padding:11px 16px;background:var(--surface-sunken);border-bottom:1px solid var(--border-strong);
  white-space:nowrap;}
.r10-table tbody td{padding:11px 16px;border-bottom:1px solid var(--border-subtle);
  color:var(--text);vertical-align:top;line-height:1.5;}
.r10-table tbody tr:last-child td{border-bottom:none;}
.r10-table tbody tr{transition:background var(--dur-1) var(--ease);}
.r10-table tbody tr:hover{background:var(--accent-wash);}
.r10-table--zebra tbody tr:nth-child(even){background:var(--surface-sunken);}
.r10-table--zebra tbody tr:nth-child(even):hover{background:var(--accent-wash);}
.r10-table td.r10-num,.r10-table th.r10-num{text-align:right;font-family:var(--font-mono);
  font-variant-numeric:tabular-nums;}
.r10-table code{font-family:var(--font-mono);font-size:.86em;color:var(--accent-fg);
  background:var(--surface-sunken);padding:.1em .35em;border-radius:var(--radius-xs);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-table-css')) {
  const s = document.createElement('style'); s.id = 'r10-table-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Data table. Pass `columns` + `rows`, or arbitrary `children` (thead/tbody).
 * A column with `numeric:true` right-aligns + tabular-nums that column.
 */
export function ContentTable({ columns, rows, zebra = false, children, className = '', ...rest }) {
  const cls = ['r10-table', zebra && 'r10-table--zebra', className].filter(Boolean).join(' ');
  return (
    <div className="r10-table-wrap">
      <table className={cls} {...rest}>
        {columns && (
          <thead>
            <tr>{columns.map((c, i) => {
              const label = typeof c === 'string' ? c : c.label;
              const num = typeof c === 'object' && c.numeric;
              return <th key={i} className={num ? 'r10-num' : undefined}>{label}</th>;
            })}</tr>
          </thead>
        )}
        {rows && (
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>{r.map((cell, ci) => {
                const num = columns && typeof columns[ci] === 'object' && columns[ci].numeric;
                return <td key={ci} className={num ? 'r10-num' : undefined}>{cell}</td>;
              })}</tr>
            ))}
          </tbody>
        )}
        {children}
      </table>
    </div>
  );
}
