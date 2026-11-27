import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-chk{display:inline-flex;align-items:flex-start;gap:9px;cursor:pointer;font-family:var(--font-sans);font-size:14.5px;line-height:1.5;color:var(--text);}
.r10-chk input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none;}
.r10-chk__box{flex:none;width:17px;height:17px;margin-top:.17em;border:1.5px solid var(--border-strong);border-radius:4px;background:var(--surface);
  display:inline-flex;align-items:center;justify-content:center;color:var(--accent-text);
  transition:background var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease);}
.r10-chk:hover .r10-chk__box{border-color:var(--text-subtle);}
.r10-chk:active .r10-chk__box{transform:scale(.9);}
.r10-chk input:focus-visible + .r10-chk__box{box-shadow:0 0 0 2px var(--ring-offset),0 0 0 4px var(--accent);}
.r10-chk--on .r10-chk__box{background:var(--accent);border-color:var(--accent);}
.r10-chk--on .r10-chk__l{color:var(--text-subtle);text-decoration:line-through;text-decoration-color:var(--text-faint);}
.r10-chk--plain.r10-chk--on .r10-chk__l{color:var(--text);text-decoration:none;}
.r10-chk--dis{cursor:default;opacity:.6;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-chk-css')) {
  const s = document.createElement('style'); s.id = 'r10-chk-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Checkbox. `strike` (default) crosses out the label when checked, for task lists. */
export function Checkbox({ checked, defaultChecked = false, onChange, label, strike = true, disabled = false, className = '', ...rest }) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const set = (v) => { if (checked === undefined) setInner(v); onChange && onChange(v); };
  return (
    <label className={['r10-chk', on && 'r10-chk--on', !strike && 'r10-chk--plain', disabled && 'r10-chk--dis', className].filter(Boolean).join(' ')} {...rest}>
      <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => set(e.target.checked)} />
      <span className="r10-chk__box">{on && <Icon name="check" size={12} strokeWidth={3} />}</span>
      {label != null && <span className="r10-chk__l">{label}</span>}
    </label>
  );
}
