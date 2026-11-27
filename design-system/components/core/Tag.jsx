import React from 'react';

const CSS = `
.r10-tag{display:inline-flex;align-items:center;gap:2px;font-family:var(--font-mono);
  font-size:12px;font-weight:500;line-height:1;padding:5px 9px 5px 7px;border-radius:var(--radius-sm);
  border:1px solid var(--border);background:var(--surface);color:var(--text-muted);
  text-decoration:none;cursor:pointer;white-space:nowrap;
  transition:background var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-tag:hover{border-color:var(--accent);color:var(--text);background:var(--accent-wash);}
.r10-tag__hash{color:var(--accent-fg);font-weight:700;}
.r10-tag--active{background:var(--accent);border-color:var(--accent);color:var(--accent-text);}
.r10-tag--active .r10-tag__hash{color:var(--accent-text);}
.r10-tag--sm{font-size:11px;padding:3px 7px 3px 5px;}
.r10-tag__count{color:var(--text-faint);font-size:11px;margin-left:2px;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tag-css')) {
  const s = document.createElement('style'); s.id = 'r10-tag-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Topic tag / filter chip. Renders a Signal `#`. Pass `count` for archive lists. */
export function Tag({ children, count, active = false, size = 'md', as = 'a', className = '', ...rest }) {
  const Tag2 = as;
  return (
    <Tag2 className={['r10-tag', active && 'r10-tag--active', size === 'sm' && 'r10-tag--sm', className].filter(Boolean).join(' ')} {...rest}>
      <span className="r10-tag__hash">#</span>{children}
      {count != null && <span className="r10-tag__count">{count}</span>}
    </Tag2>
  );
}
