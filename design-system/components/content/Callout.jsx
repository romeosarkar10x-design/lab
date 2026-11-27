import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-callout{display:flex;gap:12px;padding:14px 16px;border-radius:var(--radius-md);
  border:1px solid var(--border);border-left-width:3px;background:var(--surface);
  font-family:var(--font-sans);}
.r10-callout__icon{flex:none;margin-top:1px;}
.r10-callout__body{min-width:0;}
.r10-callout__title{font-family:var(--font-mono);font-size:11px;font-weight:600;
  text-transform:uppercase;letter-spacing:.1em;margin:0 0 4px;}
.r10-callout__content{font-size:14.5px;line-height:1.6;color:var(--text);}
.r10-callout__content :first-child{margin-top:0;}
.r10-callout__content :last-child{margin-bottom:0;}
.r10-callout--note{border-left-color:var(--accent);background:var(--accent-wash);}
.r10-callout--note .r10-callout__icon,.r10-callout--note .r10-callout__title{color:var(--accent-fg);}
.r10-callout--tip{border-left-color:var(--success);background:var(--success-bg);}
.r10-callout--tip .r10-callout__icon,.r10-callout--tip .r10-callout__title{color:var(--success);}
.r10-callout--info{border-left-color:var(--info);background:var(--info-bg);}
.r10-callout--info .r10-callout__icon,.r10-callout--info .r10-callout__title{color:var(--info);}
.r10-callout--warning{border-left-color:var(--warning);background:var(--warning-bg);}
.r10-callout--warning .r10-callout__icon,.r10-callout--warning .r10-callout__title{color:var(--warning);}
.r10-callout--danger{border-left-color:var(--danger);background:var(--danger-bg);}
.r10-callout--danger .r10-callout__icon,.r10-callout--danger .r10-callout__title{color:var(--danger);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-callout-css')) {
  const s = document.createElement('style'); s.id = 'r10-callout-css'; s.textContent = CSS; document.head.appendChild(s);
}

const MAP = {
  note: { icon: 'info', title: 'Note' },
  tip: { icon: 'lightbulb', title: 'Tip' },
  info: { icon: 'info', title: 'Info' },
  warning: { icon: 'alert-triangle', title: 'Warning' },
  danger: { icon: 'alert-circle', title: 'Caution' },
};

/** Admonition / callout box — note · tip · info · warning · danger. */
export function Callout({ variant = 'note', title, icon, children, className = '', ...rest }) {
  const cfg = MAP[variant] || MAP.note;
  return (
    <div className={['r10-callout', `r10-callout--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      <span className="r10-callout__icon"><Icon name={icon || cfg.icon} size={18} /></span>
      <div className="r10-callout__body">
        {title !== null && <p className="r10-callout__title">{title || cfg.title}</p>}
        <div className="r10-callout__content">{children}</div>
      </div>
    </div>
  );
}
