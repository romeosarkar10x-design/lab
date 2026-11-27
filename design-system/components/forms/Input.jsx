import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-field{display:flex;flex-direction:column;gap:6px;}
.r10-field__label{font-family:var(--font-mono);font-size:10px;text-transform:uppercase;
  letter-spacing:.12em;color:var(--text-subtle);}
.r10-inputwrap{position:relative;display:flex;align-items:center;}
.r10-inputwrap__icon{position:absolute;left:11px;display:flex;color:var(--text-faint);pointer-events:none;}
.r10-input{width:100%;height:var(--control-lg);font-family:var(--font-sans);font-size:14px;
  color:var(--text);background:var(--surface);border:1px solid var(--border-strong);
  border-radius:var(--radius);padding:0 12px;outline:none;
  transition:border-color var(--dur-2) var(--ease),box-shadow var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-input::placeholder{color:var(--text-faint);}
.r10-input--icon{padding-left:34px;}
.r10-input:hover{border-color:var(--text-faint);}
.r10-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-wash);}
.r10-input--sm{height:var(--control-md);font-size:13px;}
.r10-input--error{border-color:var(--danger);}
.r10-input--error:focus{box-shadow:0 0 0 3px var(--danger-bg);}
.r10-field__hint{font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-field__hint--error{color:var(--danger);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-input-css')) {
  const s = document.createElement('style'); s.id = 'r10-input-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Text field with mono label, optional leading icon, and hint/error line. */
export function Input({
  label, leadingIcon, hint, error = false, size = 'md', className = '', id, ...rest
}) {
  const fid = id || (label ? 'f-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  return (
    <div className="r10-field">
      {label && <label className="r10-field__label" htmlFor={fid}>{label}</label>}
      <div className="r10-inputwrap">
        {leadingIcon && <span className="r10-inputwrap__icon"><Icon name={leadingIcon} size={16} /></span>}
        <input
          id={fid}
          className={['r10-input', leadingIcon && 'r10-input--icon', size === 'sm' && 'r10-input--sm', error && 'r10-input--error', className].filter(Boolean).join(' ')}
          {...rest}
        />
      </div>
      {hint && <span className={['r10-field__hint', error && 'r10-field__hint--error'].filter(Boolean).join(' ')}>{hint}</span>}
    </div>
  );
}
