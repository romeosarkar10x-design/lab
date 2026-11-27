import React from 'react';
import { Icon } from '../core/Icon';
import { highlightLine } from '../content/CodeBlock';

const CSS = `
.r10-pg{border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;background:var(--syn-bg);box-shadow:var(--shadow-sm);font-family:var(--font-mono);}
.r10-pg__bar{display:flex;align-items:center;gap:8px;height:40px;padding:0 8px 0 13px;background:var(--surface-sunken);border-bottom:1px solid var(--border);}
.r10-pg__title{font-size:12px;color:var(--text-muted);font-weight:500;display:flex;align-items:center;gap:7px;}
.r10-pg__live{font-size:9.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--accent-text);background:var(--accent);padding:2px 6px;border-radius:var(--radius-xs);font-weight:700;}
.r10-pg__sp{flex:1;}
.r10-pg__langs{display:flex;border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;}
.r10-pg__lang{font-family:var(--font-mono);font-size:11px;padding:4px 9px;border:none;background:transparent;color:var(--text-subtle);cursor:pointer;}
.r10-pg__lang--on{background:var(--surface);color:var(--text);}
.r10-pg__btn{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:1px solid var(--border);border-radius:var(--radius-sm);
  background:transparent;color:var(--text-muted);font-family:var(--font-mono);font-size:12px;cursor:pointer;}
.r10-pg__btn:hover{color:var(--text);background:var(--surface-inset);}
.r10-pg__btn--run{background:var(--accent);border-color:var(--accent);color:var(--accent-text);font-weight:600;}
.r10-pg__btn--run:hover{background:var(--accent-hover);color:var(--accent-text);}
.r10-pg__ed{position:relative;font-size:13px;line-height:1.6;}
.r10-pg__ed pre,.r10-pg__ed textarea{margin:0;padding:13px 16px 13px 60px;font:inherit;white-space:pre;tab-size:2;overflow:hidden;box-sizing:border-box;width:100%;}
.r10-pg__ed pre{color:var(--syn-text);pointer-events:none;}
.r10-pg__ed textarea{position:absolute;inset:0;resize:none;border:none;outline:none;background:transparent;color:transparent;caret-color:var(--accent-fg);overflow:hidden;}
.r10-pg__ed textarea::selection{background:color-mix(in srgb,var(--azure-500) 28%,transparent);color:transparent;}
.r10-pg__gut{position:absolute;left:0;top:0;bottom:0;width:46px;padding-top:13px;text-align:right;color:var(--syn-gutter);font-size:12.5px;user-select:none;pointer-events:none;}
.r10-pg__gut div{padding-right:4px}
.r10-pg__ed .tk-com{color:var(--syn-comment);font-style:italic;}.r10-pg__ed .tk-kw{color:var(--syn-keyword);}.r10-pg__ed .tk-str{color:var(--syn-string);}
.r10-pg__ed .tk-num{color:var(--syn-number);}.r10-pg__ed .tk-fn{color:var(--syn-function);}.r10-pg__ed .tk-cls{color:var(--syn-class);}.r10-pg__ed .tk-punct{color:var(--syn-punct);}
.r10-pg__out{border-top:1px solid var(--border);background:var(--surface-sunken);}
.r10-pg__out-h{display:flex;align-items:center;gap:8px;padding:7px 13px;font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);}
.r10-pg__out-h span:last-child{margin-left:auto;text-transform:none;letter-spacing:0;color:var(--text-faint);}
.r10-pg__out-b{padding:0 13px 12px;font-size:12.5px;line-height:1.6;max-height:180px;overflow:auto;}
.r10-pg__ln{display:flex;gap:8px;color:var(--text);white-space:pre-wrap;}
.r10-pg__ln::before{content:"›";color:var(--text-faint);}
.r10-pg__ln--err{color:var(--danger);}
.r10-pg__ln--idle{color:var(--text-faint);}
.r10-pg__ln--idle::before{content:"";}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-pg-css')) {
  const s = document.createElement('style'); s.id = 'r10-pg-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Naive TS → JS: drops interfaces/type aliases, annotations, generics and `as` casts. Demo-grade only. */
export function stripTypes(src) {
  return src
    .replace(/^\s*(export\s+)?interface\s+\w+[^{]*\{[\s\S]*?^\s*\}\s*$/gm, '')
    .replace(/^\s*(export\s+)?type\s+\w+[^=]*=[^;]*;?\s*$/gm, '')
    .replace(/\s+as\s+[A-Za-z_][\w<>\[\]|, ]*/g, '')
    .replace(/(\bfunction\s+\w+|\w+\s*=\s*)<[^>()]*>(?=\s*\()/g, '$1')
    .replace(/\)\s*:\s*[A-Za-z_][\w<>\[\]|, .]*(?=\s*(\{|=>))/g, ')')
    .replace(/([\w$\]])\??\s*:\s*(?:readonly\s+)?[A-Za-z_][\w.]*(?:<[^>]*>)?(?:\[\])*(?:\s*\|\s*[A-Za-z_][\w.]*(?:\[\])*)*(?=\s*[,)=;\n])/g, '$1');
}

const fmt = (v) => {
  if (typeof v === 'string') return v;
  try { return JSON.stringify(v); } catch (e) { return String(v); }
};

/** Editable, runnable JS/TS snippet with captured console output. ⌘/Ctrl+Enter runs. */
export function Playground({ code = '', lang = 'ts', languages, title = 'playground', autoRun = false, className = '', ...rest }) {
  const sources = languages || { [lang]: code };
  const langKeys = Object.keys(sources);
  const [cur, setCur] = React.useState(langKeys.includes(lang) ? lang : langKeys[0]);
  const [srcs, setSrcs] = React.useState(sources);
  const [out, setOut] = React.useState(null);
  const [ms, setMs] = React.useState(null);
  const src = srcs[cur] || '';
  const run = () => {
    const logs = [];
    const push = (kind) => (...a) => logs.push({ kind, text: a.map(fmt).join(' ') });
    const t0 = performance.now();
    try {
      const js = cur === 'ts' ? stripTypes(src) : src;
      new Function('console', js)({ log: push('log'), info: push('log'), warn: push('log'), error: push('err') });
    } catch (e) { logs.push({ kind: 'err', text: String(e && e.message || e) }); }
    setMs((performance.now() - t0).toFixed(1));
    setOut(logs.length ? logs : [{ kind: 'idle', text: '(no output)' }]);
  };
  React.useEffect(() => { if (autoRun) run(); }, []); // eslint-disable-line
  const onKey = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); run(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.target, s = ta.selectionStart, en = ta.selectionEnd;
      const v = src.slice(0, s) + '  ' + src.slice(en);
      setSrcs({ ...srcs, [cur]: v });
      requestAnimationFrame(() => { ta.selectionStart = ta.selectionEnd = s + 2; });
    }
  };
  const lines = src.split('\n');
  return (
    <div className={['r10-pg', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-pg__bar">
        <span className="r10-pg__title"><span className="r10-pg__live">live</span>{title}</span>
        <span className="r10-pg__sp" />
        {langKeys.length > 1 && (
          <div className="r10-pg__langs">
            {langKeys.map((k) => <button key={k} type="button" className={'r10-pg__lang' + (k === cur ? ' r10-pg__lang--on' : '')} onClick={() => setCur(k)}>{k}</button>)}
          </div>
        )}
        <button type="button" className="r10-pg__btn" onClick={() => { setSrcs(sources); setOut(null); }} title="Reset"><Icon name="refresh" size={13} /></button>
        <button type="button" className="r10-pg__btn r10-pg__btn--run" onClick={run} title="Run (⌘↵)"><Icon name="play" size={12} />run</button>
      </div>
      <div className="r10-pg__ed">
        <div className="r10-pg__gut" aria-hidden="true">{lines.map((_, i) => <div key={i}>{i + 1}</div>)}</div>
        <pre aria-hidden="true" dangerouslySetInnerHTML={{ __html: lines.map((l) => highlightLine(l, cur)).join('\n') + '\n' }} />
        <textarea spellCheck={false} value={src} onChange={(e) => setSrcs({ ...srcs, [cur]: e.target.value })} onKeyDown={onKey} aria-label="Code editor" />
      </div>
      <div className="r10-pg__out">
        <div className="r10-pg__out-h"><Icon name="terminal" size={12} /><span>console</span><span>{ms != null ? ms + ' ms' : '⌘↵ to run'}</span></div>
        <div className="r10-pg__out-b">
          {(out || [{ kind: 'idle', text: 'press run to execute in your browser' }]).map((l, i) => (
            <div key={i} className={'r10-pg__ln' + (l.kind === 'err' ? ' r10-pg__ln--err' : l.kind === 'idle' ? ' r10-pg__ln--idle' : '')}>{l.text}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
