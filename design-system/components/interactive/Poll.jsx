import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-poll{border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);padding:14px 16px 12px;}
.r10-poll--compact{padding:11px 12px 9px;background:var(--surface-sunken);}
.r10-poll__h{display:flex;align-items:center;gap:7px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);margin-bottom:6px;}
.r10-poll__q{font-family:var(--font-display);font-weight:600;font-size:15.5px;line-height:1.35;color:var(--text);margin-bottom:11px;}
.r10-poll--compact .r10-poll__q{font-size:14px;margin-bottom:9px;}
.r10-poll__opts{display:flex;flex-direction:column;gap:6px;}
.r10-poll__o{position:relative;display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:8px 11px;border:1px solid var(--border);
  border-radius:var(--radius-sm);background:var(--surface);color:var(--text);font-family:var(--font-sans);font-size:13.5px;cursor:pointer;overflow:hidden;
  transition:border-color var(--dur-2) var(--ease);}
.r10-poll__o:hover{border-color:var(--border-strong);}
.r10-poll__fill{position:absolute;left:0;top:0;bottom:0;background:var(--surface-sunken);transition:width var(--dur-4) var(--ease);z-index:0;}
.r10-poll__o--mine{border-color:var(--accent-line);}
.r10-poll__o--mine .r10-poll__fill{background:var(--accent-wash);}
.r10-poll__o--lead .r10-poll__l{font-weight:600;}
.r10-poll__mk{position:relative;z-index:1;flex:none;width:16px;height:16px;border:1.5px solid var(--border-strong);border-radius:999px;display:inline-flex;align-items:center;justify-content:center;color:var(--accent-text);}
.r10-poll__mk--sq{border-radius:4px;}
.r10-poll__o--mine .r10-poll__mk{background:var(--accent);border-color:var(--accent);}
.r10-poll__l{position:relative;z-index:1;flex:1;}
.r10-poll__pc{position:relative;z-index:1;font-family:var(--font-mono);font-size:12px;color:var(--text-muted);}
.r10-poll__f{display:flex;gap:10px;align-items:center;margin-top:10px;font-family:var(--font-mono);font-size:11px;color:var(--text-subtle);}
.r10-poll__f button{background:none;border:none;padding:0;font:inherit;color:var(--text-subtle);cursor:pointer;text-decoration:underline;text-underline-offset:2px;}
.r10-poll__f button:hover{color:var(--text)}
.r10-poll__f span:last-child{margin-left:auto;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-poll-css')) {
  const s = document.createElement('style'); s.id = 'r10-poll-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Reader poll for posts or comments. Results show after voting; vote can be changed. */
export function Poll({ question, options = [], multi = false, closes, compact = false, defaultVote, onVote, className = '', ...rest }) {
  const [mine, setMine] = React.useState(defaultVote != null ? [].concat(defaultVote) : []);
  const voted = mine.length > 0;
  const counts = options.map((o, i) => (o.votes || 0) + (mine.includes(i) ? 1 : 0));
  const total = counts.reduce((a, b) => a + b, 0);
  const lead = Math.max(...counts);
  const toggle = (i) => {
    const next = multi ? (mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i]) : (mine[0] === i ? [] : [i]);
    setMine(next); onVote && onVote(next);
  };
  return (
    <div className={['r10-poll', compact && 'r10-poll--compact', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-poll__h"><Icon name="chart-bar" size={12} />poll{multi ? ' · pick any' : ''}</div>
      <div className="r10-poll__q">{question}</div>
      <div className="r10-poll__opts" role={multi ? 'group' : 'radiogroup'}>
        {options.map((o, i) => {
          const pc = total ? Math.round((counts[i] / total) * 100) : 0;
          const on = mine.includes(i);
          return (
            <button key={i} type="button" role={multi ? 'checkbox' : 'radio'} aria-checked={on} onClick={() => toggle(i)}
              className={['r10-poll__o', on && 'r10-poll__o--mine', voted && counts[i] === lead && 'r10-poll__o--lead'].filter(Boolean).join(' ')}>
              <span className="r10-poll__fill" style={{ width: voted ? pc + '%' : 0 }} />
              <span className={'r10-poll__mk' + (multi ? ' r10-poll__mk--sq' : '')}>{on && <Icon name="check" size={11} strokeWidth={3} />}</span>
              <span className="r10-poll__l">{o.label}</span>
              {voted && <span className="r10-poll__pc">{pc}%</span>}
            </button>
          );
        })}
      </div>
      <div className="r10-poll__f">
        <span>{total} {total === 1 ? 'vote' : 'votes'}</span>
        {voted && <button type="button" onClick={() => { setMine([]); onVote && onVote([]); }}>retract</button>}
        {closes && <span>{closes}</span>}
      </div>
    </div>
  );
}
