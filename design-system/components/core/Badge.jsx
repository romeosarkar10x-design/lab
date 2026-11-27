import React from 'react';

const CSS = `
.r10-badge{display:inline-flex;align-items:center;gap:5px;font-family:var(--font-mono);
  font-size:10.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;line-height:1;
  padding:4px 8px;border-radius:var(--radius-sm);border:1px solid transparent;white-space:nowrap;}
.r10-badge .r10-badge__dot{width:6px;height:6px;border-radius:999px;background:currentColor;flex:none;}
.r10-badge--default{background:var(--surface-sunken);color:var(--text-muted);border-color:var(--border);}
.r10-badge--accent{background:var(--accent-wash);color:var(--accent-fg);border-color:color-mix(in srgb,var(--accent) 35%,transparent);}
.r10-badge--solid{background:var(--accent);color:var(--accent-text);}
.r10-badge--success{background:var(--success-bg);color:var(--success);}
.r10-badge--warning{background:var(--warning-bg);color:var(--warning);}
.r10-badge--danger{background:var(--danger-bg);color:var(--danger);}
.r10-badge--info{background:var(--info-bg);color:var(--info);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-badge-css')) {
  const s = document.createElement('style'); s.id = 'r10-badge-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Compact status label. Intents: default · accent · solid · success/warning/danger/info. */
export function Badge({ children, variant = 'default', dot = false, className = '', ...rest }) {
  return (
    <span className={['r10-badge', `r10-badge--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      {dot && <span className="r10-badge__dot" />}
      {children}
    </span>
  );
}
