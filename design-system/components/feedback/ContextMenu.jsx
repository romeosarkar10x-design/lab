import React from 'react';
import { Icon } from '../core/Icon';
import { Kbd } from '../core/Kbd';

const CSS = `
.r10-cm{position:fixed;z-index:var(--z-tooltip);min-width:248px;max-width:320px;padding:5px;background:var(--surface-raised);
  border:1px solid var(--border-strong);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);font-family:var(--font-sans);
  animation:r10-cm-in 110ms var(--ease);transform-origin:top left;}
@keyframes r10-cm-in{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
.r10-cm__ctx{margin:-5px -5px 5px;padding:9px 12px 9px;border-bottom:1px solid var(--border);background:var(--surface-sunken);border-radius:var(--radius-md) var(--radius-md) 0 0;}
.r10-cm__ctx-k{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);}
.r10-cm__ctx-q{margin-top:4px;font-size:12.5px;line-height:1.45;color:var(--text-muted);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
.r10-cm__h{padding:7px 9px 3px;font-family:var(--font-mono);font-size:9.5px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-faint);}
.r10-cm__i{width:100%;display:flex;align-items:center;gap:10px;padding:7px 9px;border:none;background:transparent;border-radius:var(--radius-sm);
  color:var(--text);font-family:inherit;font-size:13.5px;text-align:left;cursor:pointer;}
.r10-cm__i .r10-icon{color:var(--text-subtle);}
.r10-cm__i--on{background:var(--accent-wash);}
.r10-cm__i--on .r10-icon{color:var(--accent-fg);}
.r10-cm__i:disabled{opacity:.42;cursor:default;}
.r10-cm__i-l{flex:1;min-width:0;}
.r10-cm__i-hint{font-family:var(--font-mono);font-size:11px;color:var(--text-faint);}
.r10-cm__sep{height:1px;background:var(--border);margin:5px 4px;}
.r10-cm__foot{margin:5px -5px -5px;padding:7px 12px;border-top:1px solid var(--border);display:flex;align-items:center;gap:7px;
  font-family:var(--font-mono);font-size:10.5px;color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-cm-css')) {
  const s = document.createElement('style'); s.id = 'r10-cm-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Custom right-click menu. Positioned at (x, y) in viewport coords and clamped to the viewport.
 * items: {label, icon?, shortcut?, hint?, disabled?, onSelect} | {heading} | 'divider'.
 * Arrow keys move, Enter selects, Esc / outside click closes.
 */
export function ContextMenu({ x = 0, y = 0, items = [], context, footer, onClose, className = '', ...rest }) {
  const ref = React.useRef(null);
  const [pos, setPos] = React.useState({ left: x, top: y });
  const actionable = items.map((it, i) => (it && typeof it === 'object' && !it.heading && !it.disabled ? i : -1)).filter((i) => i >= 0);
  const [act, setAct] = React.useState(-1);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    setPos({ left: Math.max(8, Math.min(x, vw - r.width - 8)), top: y + r.height > vh - 8 ? Math.max(8, y - r.height) : y });
  }, [x, y]);
  React.useEffect(() => {
    const down = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose && onClose(); };
    const key = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose && onClose(); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const k = actionable.indexOf(act), d = e.key === 'ArrowDown' ? 1 : -1;
        setAct(actionable[(k + d + actionable.length) % actionable.length]);
      } else if (e.key === 'Enter' && act >= 0) { e.preventDefault(); const it = items[act]; it.onSelect && it.onSelect(); onClose && onClose(); }
    };
    const t = setTimeout(() => { document.addEventListener('mousedown', down); }, 0);
    document.addEventListener('keydown', key);
    window.addEventListener('scroll', onClose, { passive: true, once: true });
    window.addEventListener('blur', onClose, { once: true });
    return () => { clearTimeout(t); document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); window.removeEventListener('scroll', onClose); window.removeEventListener('blur', onClose); };
  }, [act, items, onClose]); // eslint-disable-line
  return (
    <div ref={ref} role="menu" className={['r10-cm', className].filter(Boolean).join(' ')} style={pos} onContextMenu={(e) => e.preventDefault()} {...rest}>
      {context && (
        <div className="r10-cm__ctx">
          <div className="r10-cm__ctx-k">{context.icon && <Icon name={context.icon} size={11} />}{context.label}</div>
          {context.quote && <div className="r10-cm__ctx-q">“{context.quote}”</div>}
        </div>
      )}
      {items.map((it, i) => {
        if (it === 'divider') return <div key={i} className="r10-cm__sep" role="separator" />;
        if (it.heading) return <div key={i} className="r10-cm__h">{it.heading}</div>;
        return (
          <button key={i} type="button" role="menuitem" disabled={it.disabled}
            className={'r10-cm__i' + (act === i ? ' r10-cm__i--on' : '')}
            onMouseEnter={() => setAct(i)} onMouseLeave={() => setAct(-1)}
            onClick={() => { it.onSelect && it.onSelect(); onClose && onClose(); }}>
            <Icon name={it.icon || 'chevron-right'} size={15} />
            <span className="r10-cm__i-l">{it.label}</span>
            {it.hint && <span className="r10-cm__i-hint">{it.hint}</span>}
            {it.shortcut && <Kbd keys={it.shortcut} />}
          </button>
        );
      })}
      {footer && <div className="r10-cm__foot">{footer}</div>}
    </div>
  );
}
