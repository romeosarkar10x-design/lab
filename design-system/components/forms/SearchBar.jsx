import React from 'react';
import { Icon } from '../core/Icon';
import { Kbd } from '../core/Kbd';

const CSS = `
.r10-search{display:flex;align-items:center;gap:9px;width:100%;height:var(--control-md);
  background:var(--surface-sunken);border:1px solid var(--border);border-radius:var(--radius);
  padding:0 10px;cursor:text;color:var(--text-faint);
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease),box-shadow var(--dur-2) var(--ease);
  font-family:var(--font-sans);font-size:13.5px;text-align:left;}
.r10-search:hover{border-color:var(--border-strong);background:var(--surface);}
.r10-search:focus-within,.r10-search--open{border-color:var(--accent);background:var(--surface);box-shadow:0 0 0 3px var(--accent-wash);}
.r10-search__icon{color:var(--text-subtle);flex:none;}
.r10-search__ph{flex:1;color:var(--text-subtle);background:transparent;border:none;outline:none;font:inherit;padding:0;}
.r10-search__ph::placeholder{color:var(--text-faint);}
.r10-search__kbd{flex:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-search-css')) {
  const s = document.createElement('style'); s.id = 'r10-search-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Header search. As a trigger (default) it's a button opening a command palette;
 * pass `onChange` to make it a live input.
 */
export function SearchBar({
  placeholder = 'search the lab…', shortcut = 'Cmd+K', value, onChange,
  open = false, className = '', onClick, ...rest
}) {
  const live = typeof onChange === 'function';
  return (
    <div
      className={['r10-search', open && 'r10-search--open', className].filter(Boolean).join(' ')}
      onClick={onClick}
      {...(!live ? { role: 'button', tabIndex: 0 } : {})}
      {...rest}
    >
      <Icon name="search" size={16} className="r10-search__icon" />
      {live
        ? <input className="r10-search__ph" placeholder={placeholder} value={value} onChange={onChange} />
        : <span className="r10-search__ph">{placeholder}</span>}
      {shortcut && <span className="r10-search__kbd"><Kbd keys={shortcut} /></span>}
    </div>
  );
}
