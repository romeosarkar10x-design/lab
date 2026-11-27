import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-det{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;margin:1.4em 0;}
.r10-det > summary{list-style:none;display:flex;align-items:center;gap:9px;padding:11px 14px;cursor:pointer;user-select:none;
  font-family:var(--font-sans);font-weight:600;font-size:14.5px;color:var(--text);transition:background var(--dur-2) var(--ease);}
.r10-det > summary::-webkit-details-marker{display:none;}
.r10-det > summary:hover{background:var(--surface-sunken);}
.r10-det__chev{color:var(--text-subtle);transition:transform var(--dur-2) var(--ease);}
.r10-det[open] > summary .r10-det__chev{transform:rotate(90deg);color:var(--accent-fg);}
.r10-det__meta{margin-left:auto;font-family:var(--font-mono);font-size:11px;font-weight:400;color:var(--text-faint);}
.r10-det[open] > summary{border-bottom:1px solid var(--border);}
.r10-det__body{padding:4px 16px 14px;font-size:15px;line-height:1.65;color:var(--text);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-det-css')) {
  const s = document.createElement('style'); s.id = 'r10-det-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Collapsible section (native <details>) for proofs, derivations, long asides. */
export function Details({ summary, meta, defaultOpen = false, children, className = '', ...rest }) {
  return (
    <details className={['r10-det', className].filter(Boolean).join(' ')} open={defaultOpen || undefined} {...rest}>
      <summary><Icon name="chevron-right" size={15} className="r10-det__chev" />{summary}{meta && <span className="r10-det__meta">{meta}</span>}</summary>
      <div className="r10-det__body">{children}</div>
    </details>
  );
}
