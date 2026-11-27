import React from 'react';
import { Icon } from './Icon';

const CSS = `
.r10-iconbtn{display:inline-flex;align-items:center;justify-content:center;flex:none;
  width:var(--control-md);height:var(--control-md);border-radius:var(--radius);
  border:1px solid transparent;background:transparent;color:var(--text-muted);cursor:pointer;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease),
  border-color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease);position:relative;}
.r10-iconbtn:hover{background:var(--surface-sunken);color:var(--text);}
.r10-iconbtn:active{transform:translateY(1px);}
.r10-iconbtn:focus-visible{outline:none;box-shadow:var(--focus-ring);}
.r10-iconbtn--sm{width:var(--control-sm);height:var(--control-sm);border-radius:var(--radius-sm);}
.r10-iconbtn--lg{width:var(--control-lg);height:var(--control-lg);}
.r10-iconbtn--outline{border-color:var(--border-strong);background:var(--surface);}
.r10-iconbtn--outline:hover{border-color:var(--text-faint);background:var(--bg-subtle);}
.r10-iconbtn--active{color:var(--accent-fg);background:var(--accent-wash);}
.r10-iconbtn[disabled]{opacity:.4;cursor:not-allowed;pointer-events:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-iconbtn-css')) {
  const s = document.createElement('style'); s.id = 'r10-iconbtn-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Square icon-only control — header chrome, toolbars. Always pass `label`. */
export function IconButton({
  icon, label, variant = 'ghost', size = 'md', active = false, className = '', ...rest
}) {
  const cls = [
    'r10-iconbtn',
    variant === 'outline' && 'r10-iconbtn--outline',
    active && 'r10-iconbtn--active',
    size !== 'md' && `r10-iconbtn--${size}`, className,
  ].filter(Boolean).join(' ');
  const s = size === 'sm' ? 15 : size === 'lg' ? 19 : 17;
  return (
    <button type="button" className={cls} aria-label={label} title={label} {...rest}>
      <Icon name={icon} size={s} />
    </button>
  );
}
