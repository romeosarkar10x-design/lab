import React from 'react';

const CSS = `
.r10-dg{position:relative;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);
  background-image:radial-gradient(var(--border-subtle) 1px,transparent 1px);background-size:16px 16px;padding:18px;overflow-x:auto;}
.r10-dg svg{display:block;margin:0 auto;max-width:100%;height:auto;font-family:var(--font-mono);}
.r10-dg__edge{fill:none;stroke:var(--border-strong);stroke-width:1.5;transition:stroke var(--dur-2) var(--ease),opacity var(--dur-2) var(--ease);}
.r10-dg__elbl{fill:var(--text-subtle);font-size:10px;}
.r10-dg__node rect{fill:var(--surface-raised);stroke:var(--border-strong);stroke-width:1.5;transition:fill var(--dur-2) var(--ease),stroke var(--dur-2) var(--ease),opacity var(--dur-2) var(--ease);}
.r10-dg__node text{fill:var(--text);font-size:12px;transition:opacity var(--dur-2) var(--ease);}
.r10-dg__node .r10-dg__sub{fill:var(--text-subtle);font-size:10px;}
.r10-dg__node--accent rect{fill:var(--accent-wash);stroke:var(--accent-line);}
.r10-dg__node--muted rect{fill:var(--surface-sunken);stroke-dasharray:4 3;}
.r10-dg__node{cursor:pointer;}
.r10-dg--hov .r10-dg__node:not(.r10-dg__node--on) rect,.r10-dg--hov .r10-dg__node:not(.r10-dg__node--on) text{opacity:.35;}
.r10-dg--hov .r10-dg__edge:not(.r10-dg__edge--on){opacity:.25;}
.r10-dg__edge--on{stroke:var(--accent-fg);}
.r10-dg__node--on rect{stroke:var(--accent-fg);}
.r10-dg__cap{position:absolute;left:12px;bottom:8px;font-family:var(--font-mono);font-size:10px;color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-dg-css')) {
  const s = document.createElement('style'); s.id = 'r10-dg-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Node/edge diagram (mermaid-style), laid out on a grid you specify: each node has
 * a column `x` and row `y`. Hovering a node highlights its neighbours and edges.
 */
export function Diagram({ nodes = [], edges = [], colW = 150, rowH = 86, nodeH = 40, hint = 'hover a node', className = '', ...rest }) {
  const [hov, setHov] = React.useState(null);
  const W = (n) => Math.max(64, (Math.max(n.label.length, (n.sub || '').length) * 7.4) + 26);
  const pos = Object.fromEntries(nodes.map((n) => [n.id, { cx: n.x * colW + colW / 2, cy: n.y * rowH + nodeH / 2 + 4, w: W(n) }]));
  const maxX = Math.max(...nodes.map((n) => n.x), 0) + 1, maxY = Math.max(...nodes.map((n) => n.y), 0) + 1;
  const vw = maxX * colW, vh = (maxY - 1) * rowH + nodeH + 8;
  const near = new Set();
  if (hov) { near.add(hov); edges.forEach((e) => { if (e.from === hov) near.add(e.to); if (e.to === hov) near.add(e.from); }); }
  return (
    <div className={['r10-dg', hov && 'r10-dg--hov', className].filter(Boolean).join(' ')} {...rest}>
      <svg viewBox={`0 0 ${vw} ${vh}`} width={vw}>
        <defs>
          <marker id="r10-dg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--border-strong)" />
          </marker>
        </defs>
        {edges.map((e, i) => {
          const a = pos[e.from], b = pos[e.to]; if (!a || !b) return null;
          const vert = Math.abs(b.cy - a.cy) > Math.abs(b.cx - a.cx) * 0.4;
          const on = hov && (e.from === hov || e.to === hov);
          let d, lx, ly;
          if (vert) {
            const y1 = a.cy + (b.cy > a.cy ? nodeH / 2 : -nodeH / 2), y2 = b.cy + (b.cy > a.cy ? -nodeH / 2 : nodeH / 2);
            const my = (y1 + y2) / 2; d = `M${a.cx} ${y1}C${a.cx} ${my} ${b.cx} ${my} ${b.cx} ${y2}`; lx = (a.cx + b.cx) / 2 + 6; ly = my;
          } else {
            const x1 = a.cx + (b.cx > a.cx ? a.w / 2 : -a.w / 2), x2 = b.cx + (b.cx > a.cx ? -b.w / 2 : b.w / 2);
            const mx = (x1 + x2) / 2; d = `M${x1} ${a.cy}C${mx} ${a.cy} ${mx} ${b.cy} ${x2} ${b.cy}`; lx = mx; ly = (a.cy + b.cy) / 2 - 6;
          }
          return (
            <g key={i}>
              <path className={'r10-dg__edge' + (on ? ' r10-dg__edge--on' : '')} d={d} markerEnd={e.dir === 'none' ? undefined : 'url(#r10-dg-arr)'} strokeDasharray={e.dashed ? '4 4' : undefined} />
              {e.label && <text className="r10-dg__elbl" x={lx} y={ly} textAnchor={vert ? 'start' : 'middle'}>{e.label}</text>}
            </g>
          );
        })}
        {nodes.map((n) => {
          const p = pos[n.id];
          return (
            <g key={n.id} className={['r10-dg__node', n.tone && 'r10-dg__node--' + n.tone, near.has(n.id) && 'r10-dg__node--on'].filter(Boolean).join(' ')}
              onMouseEnter={() => setHov(n.id)} onMouseLeave={() => setHov(null)} tabIndex={0} onFocus={() => setHov(n.id)} onBlur={() => setHov(null)}>
              <rect x={p.cx - p.w / 2} y={p.cy - nodeH / 2} width={p.w} height={nodeH} rx={n.shape === 'pill' ? nodeH / 2 : 6} />
              <text x={p.cx} y={n.sub ? p.cy - 2 : p.cy + 4} textAnchor="middle">{n.label}</text>
              {n.sub && <text className="r10-dg__sub" x={p.cx} y={p.cy + 12} textAnchor="middle">{n.sub}</text>}
            </g>
          );
        })}
      </svg>
      {hint && <span className="r10-dg__cap">{hint}</span>}
    </div>
  );
}
