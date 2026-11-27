import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-anc{display:flex;flex-direction:column;gap:5px;width:100%;text-align:left;padding:8px 11px;border:1px solid var(--border);border-left:none;
  border-radius:var(--radius-sm);background:var(--surface-sunken);font-family:var(--font-sans);color:var(--text);cursor:pointer;position:relative;
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);box-shadow:inset 3px 0 0 var(--accent-line);}
.r10-anc:hover{border-color:var(--border-strong);background:var(--surface-inset);}
.r10-anc__k{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:11px;color:var(--accent-fg);}
.r10-anc__k b{font-weight:500;color:var(--text-subtle);}
.r10-anc__go{margin-left:auto;display:inline-flex;align-items:center;gap:4px;color:var(--text-faint);}
.r10-anc:hover .r10-anc__go{color:var(--accent-fg);}
.r10-anc__x{position:absolute;right:6px;top:6px;border:none;background:transparent;color:var(--text-faint);border-radius:var(--radius-xs);width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;}
.r10-anc__x:hover{color:var(--text);background:var(--surface);}
.r10-anc__q{font-size:13px;line-height:1.5;color:var(--text-muted);overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;}
.r10-anc__q--code{font-family:var(--font-mono);font-size:12px;white-space:pre;display:block;overflow-x:auto;-webkit-line-clamp:unset;color:var(--syn-text);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-anc-css')) {
  const s = document.createElement('style'); s.id = 'r10-anc-css'; s.textContent = CSS; document.head.appendChild(s);
}

const KIND_ICON = { lines: 'code', text: 'highlight', block: 'pilcrow', heading: 'hash', row: 'table', figure: 'chart-bar' };

/**
 * A reference to a spot in the post — code lines, a text highlight, a block, a heading,
 * a table row. Used in comments ("this comment points at…") and the composer.
 */
export function AnchorChip({ kind = 'text', label, quote, onClick, onRemove, className = '', ...rest }) {
  return (
    <div role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} onClick={onClick}
      onKeyDown={(e) => { if (onClick && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick(e); } }}
      className={['r10-anc', className].filter(Boolean).join(' ')} {...rest}>
      <span className="r10-anc__k">
        <Icon name={KIND_ICON[kind] || 'link'} size={12} />{label}
        {onClick && !onRemove && <span className="r10-anc__go">jump <Icon name="arrow-up-right" size={11} /></span>}
      </span>
      {quote && <span className={'r10-anc__q' + (kind === 'lines' ? ' r10-anc__q--code' : '')}>{kind === 'lines' ? quote : '“' + quote + '”'}</span>}
      {onRemove && <button type="button" className="r10-anc__x" aria-label="Remove reference" onClick={(e) => { e.stopPropagation(); onRemove(); }}><Icon name="x" size={12} /></button>}
    </div>
  );
}
