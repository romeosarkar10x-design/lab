import React from 'react';

const CSS = `
.r10-sl{display:flex;flex-direction:column;gap:7px;font-family:var(--font-mono);min-width:0;}
.r10-sl__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;}
.r10-sl__l{font-size:11px;text-transform:uppercase;letter-spacing:.11em;color:var(--text-subtle);}
.r10-sl__v{font-size:13px;color:var(--text);font-weight:600;}
.r10-sl input{-webkit-appearance:none;appearance:none;width:100%;height:18px;background:transparent;margin:0;cursor:pointer;
  --p:50%;}
.r10-sl input::-webkit-slider-runnable-track{height:4px;border-radius:999px;background:linear-gradient(90deg,var(--accent) var(--p),var(--border) var(--p));}
.r10-sl input::-moz-range-track{height:4px;border-radius:999px;background:var(--border);}
.r10-sl input::-moz-range-progress{height:4px;border-radius:999px;background:var(--accent);}
.r10-sl input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:999px;background:var(--surface);
  border:2px solid var(--text);box-shadow:var(--shadow-sm);transition:transform var(--dur-1) var(--ease);}
.r10-sl input::-moz-range-thumb{width:12px;height:12px;border-radius:999px;background:var(--surface);border:2px solid var(--text);}
.r10-sl input:active::-webkit-slider-thumb{transform:scale(1.15);}
.r10-sl input:focus-visible{outline:none;}
.r10-sl input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px var(--accent-wash),0 0 0 5px var(--accent);}
.r10-sl__marks{display:flex;justify-content:space-between;font-size:10px;color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-sl-css')) {
  const s = document.createElement('style'); s.id = 'r10-sl-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Labeled range slider with live value readout — the input for parameter demos. */
export function Slider({ label, value, defaultValue, min = 0, max = 100, step = 1, onChange, format = (v) => v, marks, className = '', ...rest }) {
  const [inner, setInner] = React.useState(defaultValue != null ? defaultValue : min);
  const v = value !== undefined ? value : inner;
  const p = ((v - min) / (max - min)) * 100;
  return (
    <div className={['r10-sl', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-sl__top">{label && <span className="r10-sl__l">{label}</span>}<span className="r10-sl__v">{format(v)}</span></div>
      <input type="range" min={min} max={max} step={step} value={v} style={{ '--p': p + '%' }} aria-label={label}
        onChange={(e) => { const n = Number(e.target.value); if (value === undefined) setInner(n); onChange && onChange(n); }} />
      {marks && <div className="r10-sl__marks">{marks.map((m) => <span key={m}>{m}</span>)}</div>}
    </div>
  );
}
