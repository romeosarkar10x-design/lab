import React from 'react';

const CSS = `
.r10-tip{position:relative;display:inline-flex;}
.r10-tip__pop{position:absolute;z-index:var(--z-tooltip);left:50%;bottom:100%;transform:translate(-50%,4px);
  margin-bottom:8px;background:var(--stone-900);color:var(--stone-50);font-family:var(--font-mono);
  font-size:11px;letter-spacing:.02em;line-height:1.3;white-space:nowrap;padding:5px 8px;border-radius:var(--radius-sm);
  box-shadow:var(--shadow-md);opacity:0;pointer-events:none;
  transition:opacity var(--dur-2) var(--ease),transform var(--dur-2) var(--ease);
  display:inline-flex;align-items:center;gap:7px;}
[data-theme="dark"] .r10-tip__pop{background:var(--stone-200);color:var(--stone-950);}
.r10-tip__pop::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);
  border:4px solid transparent;border-top-color:var(--stone-900);}
[data-theme="dark"] .r10-tip__pop::after{border-top-color:var(--stone-200);}
.r10-tip:hover .r10-tip__pop,.r10-tip:focus-within .r10-tip__pop{opacity:1;transform:translate(-50%,0);}
.r10-tip--bottom .r10-tip__pop{bottom:auto;top:100%;margin-bottom:0;margin-top:8px;transform:translate(-50%,-4px);}
.r10-tip--bottom .r10-tip__pop::after{top:auto;bottom:100%;border-top-color:transparent;border-bottom-color:var(--stone-900);}
[data-theme="dark"] .r10-tip--bottom .r10-tip__pop::after{border-bottom-color:var(--stone-200);}
.r10-tip--bottom:hover .r10-tip__pop,.r10-tip--bottom:focus-within .r10-tip__pop{transform:translate(-50%,0);}
.r10-tip__kbd{font-size:10px;color:var(--stone-400);}
[data-theme="dark"] .r10-tip__kbd{color:var(--stone-500);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tip-css')) {
  const s = document.createElement('style'); s.id = 'r10-tip-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Hover/focus tooltip (CSS-driven). Wrap a focusable trigger. */
export function Tooltip({ label, shortcut, side = 'top', children, className = '', ...rest }) {
  return (
    <span className={['r10-tip', side === 'bottom' && 'r10-tip--bottom', className].filter(Boolean).join(' ')} {...rest}>
      {children}
      <span className="r10-tip__pop" role="tooltip">
        {label}{shortcut && <span className="r10-tip__kbd">{shortcut}</span>}
      </span>
    </span>
  );
}
