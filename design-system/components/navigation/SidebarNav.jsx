import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-sidenav{display:flex;flex-direction:column;gap:22px;font-family:var(--font-sans);}
.r10-sidenav__group{display:flex;flex-direction:column;gap:3px;}
.r10-sidenav__label{font-family:var(--font-mono);font-size:10px;font-weight:600;text-transform:uppercase;
  letter-spacing:.13em;color:var(--text-subtle);padding:0 10px;margin-bottom:5px;display:flex;
  align-items:center;gap:7px;}
.r10-sidenav__label .r10-sidenav__count{margin-left:auto;color:var(--text-faint);font-weight:500;letter-spacing:.05em;}
.r10-sidenav__item{display:flex;align-items:center;gap:9px;padding:6px 10px;border-radius:var(--radius-sm);
  color:var(--text-muted);text-decoration:none;font-size:13.5px;line-height:1.3;position:relative;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-sidenav__item:hover{background:var(--surface-sunken);color:var(--text);}
.r10-sidenav__item .r10-sidenav__ico{color:var(--text-faint);flex:none;}
.r10-sidenav__item:hover .r10-sidenav__ico{color:var(--text-muted);}
.r10-sidenav__txt{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.r10-sidenav__meta{flex:none;font-family:var(--font-mono);font-size:11px;color:var(--text-faint);}
.r10-sidenav__item--active{background:var(--accent-wash);color:var(--text);font-weight:500;}
.r10-sidenav__item--active::before{content:"";position:absolute;left:0;top:6px;bottom:6px;width:2.5px;
  background:var(--accent);border-radius:2px;}
.r10-sidenav__item--active .r10-sidenav__ico{color:var(--accent-fg);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-sidenav-css')) {
  const s = document.createElement('style'); s.id = 'r10-sidenav-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Left explorer sidebar. `sections`: [{ label, count?, items:[{label, href, icon?, meta?, active?}] }].
 */
export function SidebarNav({ sections = [], onNavigate, className = '', ...rest }) {
  return (
    <nav className={['r10-sidenav', className].filter(Boolean).join(' ')} {...rest}>
      {sections.map((sec, si) => (
        <div className="r10-sidenav__group" key={si}>
          {sec.label && (
            <div className="r10-sidenav__label">
              {sec.label}
              {sec.count != null && <span className="r10-sidenav__count">{sec.count}</span>}
            </div>
          )}
          {sec.items.map((it, ii) => (
            <a
              key={ii}
              href={it.href || '#'}
              className={['r10-sidenav__item', it.active && 'r10-sidenav__item--active'].filter(Boolean).join(' ')}
              aria-current={it.active ? 'page' : undefined}
              onClick={onNavigate ? (e) => onNavigate(it, e) : undefined}
            >
              {it.icon && <span className="r10-sidenav__ico"><Icon name={it.icon} size={15} /></span>}
              <span className="r10-sidenav__txt">{it.label}</span>
              {it.meta != null && <span className="r10-sidenav__meta">{it.meta}</span>}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}
