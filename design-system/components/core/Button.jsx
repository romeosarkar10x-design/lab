import React from 'react';
import { Icon } from './Icon';

const CSS = `
.r10-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;
  font-family:var(--font-mono);font-weight:500;font-size:13px;letter-spacing:.01em;
  line-height:1;white-space:nowrap;cursor:pointer;border:1px solid transparent;
  border-radius:var(--radius);padding:0 14px;height:var(--control-md);
  transition:background var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease),
  color var(--dur-2) var(--ease),transform var(--dur-1) var(--ease),box-shadow var(--dur-2) var(--ease);
  -webkit-user-select:none;user-select:none;text-decoration:none;background:transparent;color:var(--text);}
.r10-btn:focus-visible{outline:none;box-shadow:var(--focus-ring);}
.r10-btn--sm{height:var(--control-sm);font-size:12px;padding:0 10px;border-radius:var(--radius-sm);}
.r10-btn--lg{height:var(--control-lg);font-size:14px;padding:0 20px;}
.r10-btn--block{width:100%;}
.r10-btn[disabled]{opacity:.45;cursor:not-allowed;pointer-events:none;}

.r10-btn--primary{background:var(--accent);color:var(--accent-text);}
.r10-btn--primary:hover{background:var(--accent-hover);}
.r10-btn--primary:active{transform:translateY(1px);}

.r10-btn--secondary{background:var(--surface);color:var(--text);border-color:var(--border-strong);}
.r10-btn--secondary:hover{background:var(--bg-subtle);border-color:var(--text-faint);}
.r10-btn--secondary:active{transform:translateY(1px);}

.r10-btn--ghost{background:transparent;color:var(--text-muted);}
.r10-btn--ghost:hover{background:var(--surface-sunken);color:var(--text);}
.r10-btn--ghost:active{transform:translateY(1px);}

.r10-btn--danger{background:transparent;color:var(--danger);border-color:color-mix(in srgb,var(--danger) 45%,transparent);}
.r10-btn--danger:hover{background:var(--danger-bg);border-color:var(--danger);}

.r10-btn--hard{border:1.5px solid var(--border-ink);box-shadow:var(--shadow-hard);}
.r10-btn--hard:hover{transform:translate(-1px,-1px);box-shadow:var(--shadow-hard-lg);}
.r10-btn--hard:active{transform:translate(2px,2px);box-shadow:1px 1px 0 0 var(--border-ink);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-btn-css')) {
  const s = document.createElement('style'); s.id = 'r10-btn-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Primary action control. Mono label, four intents, optional hard-shadow + icons. */
export function Button({
  children, variant = 'secondary', size = 'md', leadingIcon, trailingIcon,
  hard = false, block = false, as = 'button', className = '', ...rest
}) {
  const Tag = as;
  const cls = [
    'r10-btn', `r10-btn--${variant}`,
    size !== 'md' && `r10-btn--${size}`,
    hard && 'r10-btn--hard', block && 'r10-btn--block', className,
  ].filter(Boolean).join(' ');
  const ic = size === 'sm' ? 14 : 16;
  return (
    <Tag className={cls} {...rest}>
      {leadingIcon && <Icon name={leadingIcon} size={ic} />}
      {children}
      {trailingIcon && <Icon name={trailingIcon} size={ic} />}
    </Tag>
  );
}
