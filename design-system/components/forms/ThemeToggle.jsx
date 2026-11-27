import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-tt{display:inline-flex;align-items:center;gap:2px;padding:2px;background:var(--surface-sunken);
  border:1px solid var(--border);border-radius:var(--radius-full);}
.r10-tt__cell{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;
  border:none;background:transparent;color:var(--text-faint);border-radius:var(--radius-full);cursor:pointer;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease),box-shadow var(--dur-2) var(--ease);}
.r10-tt__cell:hover{color:var(--text-muted);}
.r10-tt__cell--on{background:var(--surface-raised);color:var(--accent-fg);box-shadow:var(--shadow-xs);}
.r10-tt__cell:focus-visible{outline:none;box-shadow:var(--focus-ring);}
.r10-tt--lg .r10-tt__cell{width:30px;height:30px;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tt-css')) {
  const s = document.createElement('style'); s.id = 'r10-tt-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Light/ink segmented toggle. Uncontrolled by default — reads & writes
 * `data-theme` on `target` (document root). Pass `value`+`onChange` to control.
 */
export function ThemeToggle({ value, onChange, target, size = 'md', className = '' }) {
  const read = () => (typeof document !== 'undefined'
    ? (document.documentElement.getAttribute('data-theme') || 'light') : 'light');
  const [theme, setTheme] = React.useState(value || 'light');
  React.useEffect(() => { if (value == null) setTheme(read()); }, []); // eslint-disable-line
  const cur = value || theme;
  const apply = (t) => {
    const el = target || (typeof document !== 'undefined' ? document.documentElement : null);
    if (el) el.setAttribute('data-theme', t);
    setTheme(t);
    if (onChange) onChange(t);
  };
  return (
    <div className={['r10-tt', size === 'lg' && 'r10-tt--lg', className].filter(Boolean).join(' ')} role="group" aria-label="Color theme">
      <button type="button" className={['r10-tt__cell', cur === 'light' && 'r10-tt__cell--on'].filter(Boolean).join(' ')}
        aria-pressed={cur === 'light'} aria-label="Light" onClick={() => apply('light')}>
        <Icon name="sun" size={15} />
      </button>
      <button type="button" className={['r10-tt__cell', cur === 'dark' && 'r10-tt__cell--on'].filter(Boolean).join(' ')}
        aria-pressed={cur === 'dark'} aria-label="Dark" onClick={() => apply('dark')}>
        <Icon name="moon" size={15} />
      </button>
    </div>
  );
}
