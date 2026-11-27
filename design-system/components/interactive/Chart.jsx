import React from 'react';

const CSS = `
.r10-chart{position:relative;font-family:var(--font-mono);}
.r10-chart svg{display:block;overflow:visible;}
.r10-chart__grid{stroke:var(--border-subtle);stroke-width:1;}
.r10-chart__axis{fill:var(--text-subtle);font-size:10.5px;}
.r10-chart__albl{fill:var(--text-faint);font-size:10px;letter-spacing:.06em;text-transform:uppercase;}
.r10-chart__line{fill:none;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;}
.r10-chart__xh{stroke:var(--border-strong);stroke-dasharray:3 3;}
.r10-chart__tip{position:absolute;pointer-events:none;z-index:2;background:var(--surface-raised);border:1px solid var(--border-strong);
  border-radius:var(--radius-sm);box-shadow:var(--shadow-md);padding:7px 9px;font-size:11px;color:var(--text);white-space:nowrap;transform:translate(-50%,-100%);margin-top:-10px;}
.r10-chart__tip-x{color:var(--text-subtle);margin-bottom:4px;}
.r10-chart__tip-r{display:flex;align-items:center;gap:7px;}
.r10-chart__sw{width:8px;height:8px;border-radius:2px;flex:none;}
.r10-chart__legend{display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:11px;color:var(--text-muted);}
.r10-chart__legend button{display:inline-flex;align-items:center;gap:6px;background:none;border:none;padding:0;font:inherit;color:inherit;cursor:pointer;}
.r10-chart__legend button[aria-pressed="false"]{opacity:.4;}
.r10-bars{display:flex;flex-direction:column;gap:9px;font-family:var(--font-mono);}
.r10-bars__row{display:flex;align-items:center;gap:12px;font-size:12px;cursor:default;}
.r10-bars__label{width:118px;flex:none;text-align:right;color:var(--text-muted);}
.r10-bars__track{flex:1;height:14px;background:var(--surface-sunken);border-radius:3px;overflow:hidden;border:1px solid var(--border-subtle);}
.r10-bars__bar{display:block;height:100%;border-radius:2px;transition:width var(--dur-4) var(--ease),filter var(--dur-2) var(--ease);}
.r10-bars__row:hover .r10-bars__bar{filter:brightness(1.08) saturate(1.2);}
.r10-bars__row:hover .r10-bars__label{color:var(--text);}
.r10-bars__val{width:56px;flex:none;color:var(--text);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-chart-css')) {
  const s = document.createElement('style'); s.id = 'r10-chart-css'; s.textContent = CSS; document.head.appendChild(s);
}

const PALETTE = ['var(--accent-line)', 'var(--azure-500)', 'var(--amber-500)', 'var(--red-500)'];
const niceMax = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v || 1))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; };

/**
 * Small interactive chart. `type="line"`: series share x values; hover shows a crosshair
 * + values, legend toggles series. `type="bar"`: horizontal bars from `data`.
 */
export function Chart({ type = 'line', series = [], data = [], height = 220, unit = '', xLabel, yLabel, formatX = (x) => x, className = '', ...rest }) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(560);
  const [hover, setHover] = React.useState(null);
  const [off, setOff] = React.useState({});
  React.useEffect(() => {
    if (!ref.current || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, e.contentRect.width)));
    ro.observe(ref.current); return () => ro.disconnect();
  }, []);

  if (type === 'bar') {
    const max = Math.max(...data.map((d) => d.v), 0) || 1;
    return (
      <div className={['r10-bars', className].filter(Boolean).join(' ')} {...rest}>
        {data.map((d) => (
          <div className="r10-bars__row" key={d.label} title={`${d.label}: ${d.v}${unit}`}>
            <span className="r10-bars__label">{d.label}</span>
            <span className="r10-bars__track"><span className="r10-bars__bar" style={{ width: `${(d.v / max) * 100}%`, background: d.hl ? 'var(--accent)' : 'var(--border-strong)' }} /></span>
            <span className="r10-bars__val">{d.v}{unit}</span>
          </div>
        ))}
      </div>
    );
  }

  const P = { l: 46, r: 14, t: 12, b: yLabel || xLabel ? 36 : 26 };
  const vis = series.map((s, i) => ({ ...s, color: s.color || PALETTE[i % PALETTE.length], i })).filter((s) => !off[s.name]);
  const xs = (series[0] && series[0].data.map((d) => d.x)) || [];
  const ymax = niceMax(Math.max(1e-9, ...vis.flatMap((s) => s.data.map((d) => d.y))));
  const iw = w - P.l - P.r, ih = height - P.t - P.b;
  const X = (k) => P.l + (xs.length < 2 ? iw / 2 : (k / (xs.length - 1)) * iw);
  const Y = (v) => P.t + ih - (v / ymax) * ih;
  const ticks = [0, .25, .5, .75, 1].map((f) => f * ymax);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const k = Math.round(((e.clientX - r.left - P.l) / iw) * (xs.length - 1));
    setHover(k >= 0 && k < xs.length ? k : null);
  };
  return (
    <div ref={ref} className={['r10-chart', className].filter(Boolean).join(' ')} {...rest}>
      <svg width={w} height={height} onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line className="r10-chart__grid" x1={P.l} x2={w - P.r} y1={Y(t)} y2={Y(t)} />
            <text className="r10-chart__axis" x={P.l - 8} y={Y(t) + 3.5} textAnchor="end">{+t.toFixed(2)}</text>
          </g>
        ))}
        {xs.map((x, k) => <text key={k} className="r10-chart__axis" x={X(k)} y={P.t + ih + 16} textAnchor="middle">{formatX(x)}</text>)}
        {yLabel && <text className="r10-chart__albl" x={P.l} y={height - 2}>{yLabel}{unit ? ` (${unit})` : ''}</text>}
        {xLabel && <text className="r10-chart__albl" x={w - P.r} y={height - 2} textAnchor="end">{xLabel}</text>}
        {hover != null && <line className="r10-chart__xh" x1={X(hover)} x2={X(hover)} y1={P.t} y2={P.t + ih} />}
        {vis.map((s) => (
          <g key={s.name}>
            <path className="r10-chart__line" stroke={s.color} d={s.data.map((d, k) => (k ? 'L' : 'M') + X(k) + ' ' + Y(d.y)).join(' ')} />
            {s.data.map((d, k) => <circle key={k} cx={X(k)} cy={Y(d.y)} r={hover === k ? 4.5 : 2.5} fill={hover === k ? s.color : 'var(--syn-bg)'} stroke={s.color} strokeWidth="2" />)}
          </g>
        ))}
      </svg>
      {hover != null && vis.length > 0 && (
        <div className="r10-chart__tip" style={{ left: X(hover), top: Math.min(...vis.map((s) => Y(s.data[hover].y))) }}>
          <div className="r10-chart__tip-x">{xLabel ? xLabel + ' ' : ''}{formatX(xs[hover])}</div>
          {vis.map((s) => <div className="r10-chart__tip-r" key={s.name}><span className="r10-chart__sw" style={{ background: s.color }} />{s.name}: <b>{s.data[hover].y}{unit}</b></div>)}
        </div>
      )}
      {series.length > 1 && (
        <div className="r10-chart__legend">
          {series.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={!off[s.name]} onClick={() => setOff({ ...off, [s.name]: !off[s.name] })}>
              <span className="r10-chart__sw" style={{ background: s.color || PALETTE[i % PALETTE.length] }} />{s.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
