import React from 'react';
import { Checkbox } from '../forms/Checkbox';

const CSS = `
.r10-tasks{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;margin:1.3em 0;}
.r10-tasks__h{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--border);background:var(--surface-sunken);}
.r10-tasks__t{font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);}
.r10-tasks__bar{flex:1;height:4px;border-radius:999px;background:var(--border);overflow:hidden;max-width:160px;margin-left:auto;}
.r10-tasks__bar span{display:block;height:100%;background:var(--accent);transition:width var(--dur-3) var(--ease);}
.r10-tasks__n{font-family:var(--font-mono);font-size:11px;color:var(--text-muted);}
.r10-tasks ul{list-style:none;margin:0;padding:8px 14px 10px;display:flex;flex-direction:column;gap:6px;}
.r10-tasks li{display:flex;align-items:flex-start;gap:8px;list-style:none;margin:0;}
.r10-tasks li::before{display:none;}
.r10-tasks__meta{margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--text-faint);padding-top:3px;white-space:nowrap;}
.r10-tasks__sub{padding-left:26px !important;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tasks-css')) {
  const s = document.createElement('style'); s.id = 'r10-tasks-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Interactive checklist with a progress bar. Items: {id, label, done?, meta?, indent?}. */
export function TaskList({ items = [], title = 'todo', readOnly = false, onChange, className = '', ...rest }) {
  const [state, setState] = React.useState(() => Object.fromEntries(items.map((t) => [t.id, !!t.done])));
  const n = Object.values(state).filter(Boolean).length;
  const toggle = (id, v) => { const next = { ...state, [id]: v }; setState(next); onChange && onChange(next); };
  return (
    <div className={['r10-tasks', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-tasks__h">
        <span className="r10-tasks__t">{title}</span>
        <span className="r10-tasks__bar"><span style={{ width: (items.length ? (n / items.length) * 100 : 0) + '%' }} /></span>
        <span className="r10-tasks__n">{n}/{items.length}</span>
      </div>
      <ul>
        {items.map((t) => (
          <li key={t.id} className={t.indent ? 'r10-tasks__sub' : undefined}>
            <Checkbox checked={state[t.id]} onChange={(v) => toggle(t.id, v)} label={t.label} disabled={readOnly} />
            {t.meta && <span className="r10-tasks__meta">{t.meta}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
