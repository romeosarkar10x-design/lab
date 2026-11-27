import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-quiz{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);overflow:hidden;}
.r10-quiz__h{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--surface-sunken);border-bottom:1px solid var(--border);
  font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);}
.r10-quiz__h b{margin-left:auto;font-weight:500;letter-spacing:0;text-transform:none;font-size:11px;}
.r10-quiz__q{padding:14px 16px 4px;font-family:var(--font-display);font-weight:600;font-size:16px;line-height:1.4;color:var(--text);}
.r10-quiz__opts{display:flex;flex-direction:column;gap:7px;padding:10px 16px 16px;}
.r10-quiz__o{display:flex;align-items:center;gap:11px;text-align:left;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);
  background:var(--surface);color:var(--text);font-family:var(--font-sans);font-size:14px;cursor:pointer;
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease);}
.r10-quiz__o:hover:not(:disabled){border-color:var(--border-strong);background:var(--surface-sunken);}
.r10-quiz__o:disabled{cursor:default;}
.r10-quiz__k{flex:none;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border-strong);
  border-radius:var(--radius-xs);font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-quiz__o code{font-family:var(--font-mono);font-size:.88em;}
.r10-quiz__o--right{border-color:var(--success);background:var(--success-bg);}
.r10-quiz__o--right .r10-quiz__k{border-color:var(--success);color:var(--success);}
.r10-quiz__o--wrong{border-color:var(--danger);background:var(--danger-bg);}
.r10-quiz__o--wrong .r10-quiz__k{border-color:var(--danger);color:var(--danger);}
.r10-quiz__o--dim{opacity:.55;}
.r10-quiz__why{margin:0 16px 16px;padding:11px 13px;border-radius:var(--radius-sm);background:var(--surface-sunken);font-size:13.5px;line-height:1.55;color:var(--text-muted);
  display:flex;gap:9px;animation:r10-quiz-in var(--dur-3) var(--ease);}
.r10-quiz__why .r10-icon{margin-top:2px;}
.r10-quiz__why--ok .r10-icon{color:var(--success)}.r10-quiz__why--no .r10-icon{color:var(--danger)}
.r10-quiz__retry{margin-left:auto;background:none;border:none;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);cursor:pointer;align-self:flex-start;white-space:nowrap;}
.r10-quiz__retry:hover{color:var(--text)}
@keyframes r10-quiz-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-quiz-css')) {
  const s = document.createElement('style'); s.id = 'r10-quiz-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Check-yourself question. One correct option; each option may carry its own `why`. Keys 1–9 answer. */
export function Quiz({ question, options = [], explanation, label = 'check yourself', className = '', ...rest }) {
  const [pick, setPick] = React.useState(null);
  const answered = pick != null;
  const right = answered && options[pick].correct;
  const why = answered ? (options[pick].why || explanation) : null;
  const onKey = (e) => { const n = parseInt(e.key, 10); if (!answered && n >= 1 && n <= options.length) setPick(n - 1); };
  return (
    <div className={['r10-quiz', className].filter(Boolean).join(' ')} tabIndex={0} onKeyDown={onKey} {...rest}>
      <div className="r10-quiz__h"><Icon name="help" size={13} />{label}<b>{answered ? (right ? 'correct' : 'not quite') : options.length + ' options'}</b></div>
      <div className="r10-quiz__q">{question}</div>
      <div className="r10-quiz__opts">
        {options.map((o, i) => {
          const cls = !answered ? '' : o.correct ? ' r10-quiz__o--right' : i === pick ? ' r10-quiz__o--wrong' : ' r10-quiz__o--dim';
          return (
            <button key={i} type="button" className={'r10-quiz__o' + cls} disabled={answered} onClick={() => setPick(i)}>
              <span className="r10-quiz__k">{answered && o.correct ? <Icon name="check" size={13} /> : answered && i === pick ? <Icon name="x" size={13} /> : i + 1}</span>
              <span>{o.label}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={'r10-quiz__why ' + (right ? 'r10-quiz__why--ok' : 'r10-quiz__why--no')}>
          <Icon name={right ? 'check-circle' : 'alert-circle'} size={16} />
          <span>{why}</span>
          <button type="button" className="r10-quiz__retry" onClick={() => setPick(null)}>try again</button>
        </div>
      )}
    </div>
  );
}
