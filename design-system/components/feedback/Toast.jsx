import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-toast{position:fixed;left:50%;bottom:28px;z-index:var(--z-toast);transform:translateX(-50%);display:flex;align-items:center;gap:10px;
  padding:9px 9px 9px 14px;background:var(--stone-900);color:var(--stone-50);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);
  font-family:var(--font-sans);font-size:13.5px;max-width:min(560px,92vw);animation:r10-toast-in var(--dur-3) var(--ease);}
[data-theme="dark"] .r10-toast{background:var(--stone-100);color:var(--stone-950);}
.r10-toast--inline{position:static;transform:none;animation:none;}
@keyframes r10-toast-in{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translateX(-50%)}}
.r10-toast__ic{color:var(--signal-400);display:flex;}
[data-theme="dark"] .r10-toast__ic{color:var(--signal-700);}
.r10-toast__m{flex:1;min-width:0;}
.r10-toast__m code{font-family:var(--font-mono);font-size:12px;opacity:.75;margin-left:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;max-width:220px;vertical-align:bottom;}
.r10-toast__a{border:none;background:var(--signal-400);color:var(--stone-950);font-family:var(--font-mono);font-size:12px;font-weight:600;
  height:28px;padding:0 11px;border-radius:var(--radius-sm);cursor:pointer;white-space:nowrap;}
.r10-toast__a:hover{background:var(--signal-300);}
.r10-toast__x{border:none;background:transparent;color:inherit;opacity:.55;width:28px;height:28px;border-radius:var(--radius-sm);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}
.r10-toast__x:hover{opacity:1;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-toast-css')) {
  const s = document.createElement('style'); s.id = 'r10-toast-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Transient confirmation ("link copied") with optional action. Auto-dismisses after `duration` ms (0 = sticky). */
export function Toast({ message, detail, icon = 'check', action, onAction, onClose, duration = 4000, inline = false, className = '', ...rest }) {
  React.useEffect(() => {
    if (!duration || !onClose) return;
    const t = setTimeout(onClose, duration); return () => clearTimeout(t);
  }, [duration, onClose, message]);
  return (
    <div role="status" className={['r10-toast', inline && 'r10-toast--inline', className].filter(Boolean).join(' ')} {...rest}>
      <span className="r10-toast__ic"><Icon name={icon} size={16} /></span>
      <span className="r10-toast__m">{message}{detail && <code>{detail}</code>}</span>
      {action && <button type="button" className="r10-toast__a" onClick={onAction}>{action}</button>}
      {onClose && <button type="button" className="r10-toast__x" onClick={onClose} aria-label="Dismiss"><Icon name="x" size={14} /></button>}
    </div>
  );
}
