import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-crumb{display:flex;align-items:center;flex-wrap:wrap;gap:2px;font-family:var(--font-mono);font-size:12px;}
.r10-crumb__link{display:inline-flex;align-items:center;gap:5px;color:var(--text-subtle);text-decoration:none;
  padding:3px 6px;border-radius:var(--radius-xs);transition:color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-crumb__link:hover{color:var(--text);background:var(--surface-sunken);}
.r10-crumb__sep{color:var(--text-faint);display:inline-flex;}
.r10-crumb__current{color:var(--text);padding:3px 6px;font-weight:500;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-crumb-css')) {
  const s = document.createElement('style'); s.id = 'r10-crumb-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Breadcrumb trail. `items`: [{label, href, icon?}] — the last is the current page. */
export function Breadcrumb({ items = [], className = '', ...rest }) {
  return (
    <nav className={['r10-crumb', className].filter(Boolean).join(' ')} aria-label="Breadcrumb" {...rest}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {last
              ? <span className="r10-crumb__current" aria-current="page">{it.label}</span>
              : <a className="r10-crumb__link" href={it.href || '#'}>
                  {it.icon && <Icon name={it.icon} size={13} />}{it.label}
                </a>}
            {!last && <span className="r10-crumb__sep"><Icon name="chevron-right" size={13} /></span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
