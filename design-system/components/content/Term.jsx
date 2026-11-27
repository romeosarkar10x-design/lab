import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-pop-host{position:relative;display:inline;}
.r10-pop{position:absolute;z-index:var(--z-tooltip);left:50%;bottom:calc(100% + 8px);transform:translate(-50%,4px);width:max-content;max-width:300px;
  background:var(--surface-raised);border:1px solid var(--border-strong);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);
  padding:10px 12px;font-family:var(--font-sans);font-size:13px;line-height:1.55;font-weight:400;font-style:normal;color:var(--text);text-align:left;
  opacity:0;pointer-events:none;transition:opacity var(--dur-2) var(--ease),transform var(--dur-2) var(--ease);white-space:normal;}
.r10-pop-host:hover > .r10-pop,.r10-pop-host:focus-within > .r10-pop{opacity:1;transform:translate(-50%,0);pointer-events:auto;}
.r10-pop code{font-family:var(--font-mono);font-size:.88em;background:var(--surface-sunken);padding:.05em .3em;border-radius:var(--radius-xs);}
.r10-pop__h{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);margin-bottom:5px;}
.r10-term-w{text-decoration:underline dotted var(--text-subtle);text-decoration-thickness:1.5px;text-underline-offset:3px;cursor:help;outline:none;}
.r10-term-w:hover,.r10-term-w:focus{text-decoration-color:var(--accent-fg);color:var(--accent-fg);}
.r10-term-pop__t{font-family:var(--font-display);font-weight:600;font-size:14px;color:var(--text);margin-bottom:3px;}
.r10-term-pop__more{display:inline-flex;align-items:center;gap:4px;margin-top:7px;font-family:var(--font-mono);font-size:11px;color:var(--accent-fg);text-decoration:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-term-w-css')) {
  const s = document.createElement('style'); s.id = 'r10-term-w-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Inline glossary term: dotted underline, definition on hover/focus. */
export function Term({ term, def, href, children, className = '', ...rest }) {
  return (
    <span className={['r10-pop-host', className].filter(Boolean).join(' ')} {...rest}>
      <span className="r10-term-w" tabIndex={0}>{children || term}</span>
      <span className="r10-pop" role="tooltip">
        <span className="r10-pop__h"><Icon name="book-open" size={11} />glossary</span>
        <span className="r10-term-pop__t" style={{ display: 'block' }}>{term || children}</span>
        {def}
        {href && <a className="r10-term-pop__more" href={href} style={{ display: 'flex' }}>read more <Icon name="arrow-right" size={11} /></a>}
      </span>
    </span>
  );
}
