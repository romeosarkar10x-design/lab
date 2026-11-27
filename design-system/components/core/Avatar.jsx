import React from 'react';

const CSS = `
.r10-avatar{display:inline-flex;align-items:center;justify-content:center;flex:none;
  border-radius:var(--radius-full);overflow:hidden;background:var(--surface-sunken);
  color:var(--text-muted);font-family:var(--font-mono);font-weight:600;line-height:1;
  border:1px solid var(--border);box-sizing:border-box;}
.r10-avatar img{width:100%;height:100%;object-fit:cover;display:block;}
.r10-avatar--ring{box-shadow:0 0 0 2px var(--bg),0 0 0 3.5px var(--accent);}
.r10-avatar--square{border-radius:var(--radius);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-avatar-css')) {
  const s = document.createElement('style'); s.id = 'r10-avatar-css'; s.textContent = CSS; document.head.appendChild(s);
}

function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || '?';
}

/** Circular (or square) avatar. Falls back to initials when `src` is absent. */
export function Avatar({ src, name = '', size = 32, ring = false, square = false, className = '', style, ...rest }) {
  const cls = ['r10-avatar', ring && 'r10-avatar--ring', square && 'r10-avatar--square', className].filter(Boolean).join(' ');
  return (
    <span className={cls} style={{ width: size, height: size, fontSize: Math.round(size * 0.4), ...style }} {...rest}>
      {src ? <img src={src} alt={name} /> : initials(name)}
    </span>
  );
}
