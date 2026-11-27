import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-term{border:1px solid var(--stone-800);border-radius:var(--radius-md);overflow:hidden;background:#14130d;box-shadow:var(--shadow-sm);font-family:var(--font-mono);color:#d9d4c6;}
.r10-term__bar{display:flex;align-items:center;gap:10px;height:36px;padding:0 8px 0 13px;background:#1c1b14;border-bottom:1px solid #2c2a20;}
.r10-term__dots{display:flex;gap:5px;}.r10-term__dot{width:9px;height:9px;border-radius:999px;background:#3a372b;}
.r10-term__t{font-size:12px;color:#9a9483;}
.r10-term__sp{flex:1}
.r10-term__btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:26px;min-width:26px;padding:0 7px;border:none;border-radius:var(--radius-sm);
  background:transparent;color:#9a9483;cursor:pointer;font-family:var(--font-mono);font-size:11px;}
.r10-term__btn:hover{background:#2c2a20;color:#ece9df;}
.r10-term__body{padding:13px 16px;font-size:12.5px;line-height:1.65;min-height:var(--r10-term-h,180px);white-space:pre-wrap;}
.r10-term__p{color:var(--signal-400);}
.r10-term__cmd{color:#ece9df;}
.r10-term__out{color:#b0aa98;}
.r10-term__ok{color:#5dd47a}.r10-term__err{color:#ff7a63}.r10-term__dim{color:#6e6856}
.r10-term__cur{display:inline-block;width:.6em;height:1.1em;vertical-align:-.18em;background:var(--signal-400);animation:r10-blink 1s steps(1) infinite;}
@keyframes r10-blink{50%{opacity:0}}
.r10-term__prog{height:2px;background:#2c2a20;}
.r10-term__prog span{display:block;height:100%;background:var(--signal-400);transition:width 120ms linear;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-term-css')) {
  const s = document.createElement('style'); s.id = 'r10-term-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Replays a recorded terminal session. `steps`: [{cmd:'cargo bench'} | {out:'…', tone?:'ok'|'err'|'dim', delay?:ms}].
 * Commands type out character by character; starts when scrolled into view.
 */
export function TerminalReplay({ steps = [], title = 'zsh', prompt = '$', height = 180, autoPlay = true, className = '', ...rest }) {
  const ref = React.useRef(null);
  const [i, setI] = React.useState(0);
  const [c, setC] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);
  const done = i >= steps.length;
  React.useEffect(() => {
    if (!autoPlay || !ref.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlaying(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(ref.current); return () => io.disconnect();
  }, [autoPlay]);
  React.useEffect(() => {
    if (!playing || done) { if (done) setPlaying(false); return; }
    const st = steps[i];
    let t;
    if (st.cmd != null && c < st.cmd.length) t = setTimeout(() => setC(c + 1), (28 + Math.random() * 40) / speed);
    else t = setTimeout(() => { setI(i + 1); setC(0); }, (st.cmd != null ? 380 : (st.delay != null ? st.delay : 140)) / speed);
    return () => clearTimeout(t);
  }, [playing, i, c, speed, done, steps]);
  const restart = () => { setI(0); setC(0); setPlaying(true); };
  const shown = steps.slice(0, i + 1);
  return (
    <div ref={ref} className={['r10-term', className].filter(Boolean).join(' ')} style={{ '--r10-term-h': height + 'px' }} {...rest}>
      <div className="r10-term__bar">
        <div className="r10-term__dots"><span className="r10-term__dot" /><span className="r10-term__dot" /><span className="r10-term__dot" /></div>
        <span className="r10-term__t">{title}</span>
        <span className="r10-term__sp" />
        <button type="button" className="r10-term__btn" onClick={() => setSpeed(speed === 1 ? 2 : speed === 2 ? 4 : 1)} title="Speed">{speed}×</button>
        <button type="button" className="r10-term__btn" onClick={restart} aria-label="Restart"><Icon name="refresh" size={13} /></button>
        <button type="button" className="r10-term__btn" onClick={() => (done ? restart() : setPlaying(!playing))} aria-label={playing ? 'Pause' : 'Play'}>
          <Icon name={playing ? 'pause' : 'play'} size={13} />
        </button>
      </div>
      <div className="r10-term__prog"><span style={{ width: (Math.min(i, steps.length) / Math.max(1, steps.length)) * 100 + '%' }} /></div>
      <div className="r10-term__body" aria-live="polite">
        {shown.map((st, k) => {
          const cur = k === i;
          if (st.cmd != null) return (
            <div key={k}><span className="r10-term__p">{prompt} </span><span className="r10-term__cmd">{cur ? st.cmd.slice(0, c) : st.cmd}</span>{cur && !done && <span className="r10-term__cur" />}</div>
          );
          if (cur && !done) return null;
          return <div key={k} className={'r10-term__out' + (st.tone ? ' r10-term__' + st.tone : '')}>{st.out}</div>;
        })}
        {done && <div><span className="r10-term__p">{prompt} </span><span className="r10-term__cur" /></div>}
      </div>
    </div>
  );
}
