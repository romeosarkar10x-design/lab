import React from 'react';
import { CodeBlock } from '../content/CodeBlock';

const CSS = `
.r10-ctabs{border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-sm);background:var(--syn-bg);}
.r10-ctabs__bar{display:flex;align-items:flex-end;gap:2px;padding:6px 8px 0;background:var(--surface-sunken);border-bottom:1px solid var(--border);overflow-x:auto;}
.r10-ctabs__tab{font-family:var(--font-mono);font-size:12px;padding:7px 12px 8px;border:none;background:transparent;color:var(--text-subtle);
  cursor:pointer;border-radius:var(--radius-sm) var(--radius-sm) 0 0;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap;
  transition:color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-ctabs__tab:hover{color:var(--text);}
.r10-ctabs__tab--on{color:var(--text);background:var(--syn-bg);border-bottom-color:var(--accent);}
.r10-ctabs__sync{margin-left:auto;align-self:center;font-family:var(--font-mono);font-size:10px;color:var(--text-faint);padding:0 6px 6px;white-space:nowrap;}
.r10-ctabs .r10-cb{border:none;border-radius:0;box-shadow:none;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-ctabs-css')) {
  const s = document.createElement('style'); s.id = 'r10-ctabs-css'; s.textContent = CSS; document.head.appendChild(s);
}

const KEY = 'r10-code-lang';
const EVT = 'r10-code-lang';

/**
 * Same snippet in several languages. With `sync` (default), picking a language
 * switches every CodeTabs on the page and is remembered across visits.
 */
export function CodeTabs({ tabs = [], sync = true, defaultIndex = 0, className = '', codeProps = {}, ...rest }) {
  const initial = () => {
    if (sync) { try { const l = localStorage.getItem(KEY); const i = tabs.findIndex((t) => t.label === l); if (i >= 0) return i; } catch (e) {} }
    return defaultIndex;
  };
  const [idx, setIdx] = React.useState(initial);
  React.useEffect(() => {
    if (!sync) return;
    const on = (e) => { const i = tabs.findIndex((t) => t.label === e.detail); if (i >= 0) setIdx(i); };
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, [sync, tabs]);
  const pick = (i) => {
    setIdx(i);
    if (sync) { try { localStorage.setItem(KEY, tabs[i].label); } catch (e) {} window.dispatchEvent(new CustomEvent(EVT, { detail: tabs[i].label })); }
  };
  const t = tabs[idx] || tabs[0] || {};
  return (
    <div className={['r10-ctabs', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-ctabs__bar" role="tablist">
        {tabs.map((tb, i) => (
          <button key={tb.label} role="tab" aria-selected={i === idx} type="button"
            className={'r10-ctabs__tab' + (i === idx ? ' r10-ctabs__tab--on' : '')} onClick={() => pick(i)}>{tb.label}</button>
        ))}
        {sync && <span className="r10-ctabs__sync">synced across page</span>}
      </div>
      <CodeBlock key={t.label} code={t.code} lang={t.lang || t.label} filename={t.filename} highlightLines={t.highlightLines} {...codeProps} />
    </div>
  );
}
