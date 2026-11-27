import React from 'react';

const CSS = `
.r10-kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:21px;
  padding:0 6px;font-family:var(--font-mono);font-size:11px;font-weight:600;line-height:1;
  color:var(--text-muted);background:var(--surface-raised);border:1px solid var(--border-strong);
  border-bottom-width:2px;border-radius:var(--radius-sm);box-shadow:var(--shadow-xs);}
.r10-kbd-group{display:inline-flex;align-items:center;gap:3px;}
.r10-kbd-group .r10-kbd-plus{color:var(--text-faint);font-size:10px;font-family:var(--font-mono);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-kbd-css')) {
  const s = document.createElement('style'); s.id = 'r10-kbd-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Keycap. Pass a string of `+`-joined keys (e.g. "Cmd+K") or a single key. */
export function Kbd({ children, keys, className = '', ...rest }) {
  if (keys) {
    const parts = keys.split('+').map((k) => k.trim());
    return (
      <span className={['r10-kbd-group', className].filter(Boolean).join(' ')} {...rest}>
        {parts.map((k, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="r10-kbd-plus">+</span>}
            <kbd className="r10-kbd">{k}</kbd>
          </React.Fragment>
        ))}
      </span>
    );
  }
  return <kbd className={['r10-kbd', className].filter(Boolean).join(' ')} {...rest}>{children}</kbd>;
}
