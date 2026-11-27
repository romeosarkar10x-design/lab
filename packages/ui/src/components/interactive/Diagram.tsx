import { useId, useState, type ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import type { DiagramEdge, DiagramNode } from '../../schemas/diagram.ts';
import './Diagram.css';

export type { DiagramEdge, DiagramNode } from '../../schemas/diagram.ts';

export interface DiagramProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Validate untrusted graphs with `diagramSchema` (unique ids, edges reference real nodes). */
  readonly nodes: readonly DiagramNode[];
  readonly edges?: readonly DiagramEdge[];
  readonly colW?: number;
  readonly rowH?: number;
  readonly nodeH?: number;
  /** Small caption in the corner. Pass `null` to hide. */
  readonly hint?: string | null;
}

const NO_EDGES: readonly DiagramEdge[] = [];

interface Placed {
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
}

const nodeWidth = (n: DiagramNode): number =>
  Math.max(64, Math.max(n.label.length, (n.sub ?? '').length) * 7.4 + 26);

/** Ids of `id` and its direct neighbours. */
export function neighbourhood(
  id: string | null,
  edges: readonly DiagramEdge[],
): ReadonlySet<string> {
  const near = new Set<string>();
  if (id === null) return near;
  near.add(id);
  for (const e of edges) {
    if (e.from === id) near.add(e.to);
    if (e.to === id) near.add(e.from);
  }
  return near;
}

/**
 * Node/edge diagram (mermaid-style), laid out on a grid you specify: each node has
 * a column `x` and row `y`. Hovering or focusing a node highlights its neighbours and edges.
 */
export function Diagram({
  nodes,
  edges = NO_EDGES,
  colW = 150,
  rowH = 86,
  nodeH = 40,
  hint = 'hover a node',
  className,
  ...rest
}: DiagramProps) {
  const markerId = `r10-dg-arr-${useId().replace(/:/g, '')}`;
  const [hov, setHov] = useState<string | null>(null);
  const pos = new Map<string, Placed>(
    nodes.map((n) => [
      n.id,
      { cx: n.x * colW + colW / 2, cy: n.y * rowH + nodeH / 2 + 4, w: nodeWidth(n) },
    ]),
  );
  const maxX = Math.max(...nodes.map((n) => n.x), 0) + 1;
  const maxY = Math.max(...nodes.map((n) => n.y), 0) + 1;
  const vw = maxX * colW;
  const vh = (maxY - 1) * rowH + nodeH + 8;
  const near = neighbourhood(hov, edges);

  return (
    <div className={cx('r10-dg', hov !== null && 'r10-dg--hov', className)} {...rest}>
      <svg viewBox={`0 0 ${String(vw)} ${String(vh)}`} width={vw} role="group" aria-label="Diagram">
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10z" fill="var(--border-strong)" />
          </marker>
        </defs>
        {edges.map((e) => {
          const a = pos.get(e.from);
          const b = pos.get(e.to);
          if (a === undefined || b === undefined) return null;
          const vert = Math.abs(b.cy - a.cy) > Math.abs(b.cx - a.cx) * 0.4;
          const on = hov !== null && (e.from === hov || e.to === hov);
          let d: string;
          let lx: number;
          let ly: number;
          if (vert) {
            const down = b.cy > a.cy;
            const y1 = a.cy + (down ? nodeH / 2 : -nodeH / 2);
            const y2 = b.cy + (down ? -nodeH / 2 : nodeH / 2);
            const my = (y1 + y2) / 2;
            d = `M${String(a.cx)} ${String(y1)}C${String(a.cx)} ${String(my)} ${String(b.cx)} ${String(my)} ${String(b.cx)} ${String(y2)}`;
            lx = (a.cx + b.cx) / 2 + 6;
            ly = my;
          } else {
            const right = b.cx > a.cx;
            const x1 = a.cx + (right ? a.w / 2 : -a.w / 2);
            const x2 = b.cx + (right ? -b.w / 2 : b.w / 2);
            const mx = (x1 + x2) / 2;
            d = `M${String(x1)} ${String(a.cy)}C${String(mx)} ${String(a.cy)} ${String(mx)} ${String(b.cy)} ${String(x2)} ${String(b.cy)}`;
            lx = mx;
            ly = (a.cy + b.cy) / 2 - 6;
          }
          return (
            <g key={`${e.from}->${e.to}`}>
              <path
                className={cx('r10-dg__edge', on && 'r10-dg__edge--on')}
                d={d}
                {...(e.dir === 'none' ? {} : { markerEnd: `url(#${markerId})` })}
                {...(e.dashed === true ? { strokeDasharray: '4 4' } : {})}
              />
              {e.label !== undefined && (
                <text className="r10-dg__elbl" x={lx} y={ly} textAnchor={vert ? 'start' : 'middle'}>
                  {e.label}
                </text>
              )}
            </g>
          );
        })}
        {nodes.map((n) => {
          const p = pos.get(n.id);
          if (p === undefined) return null;
          return (
            <g
              key={n.id}
              className={cx(
                'r10-dg__node',
                n.tone !== undefined && `r10-dg__node--${n.tone}`,
                near.has(n.id) && 'r10-dg__node--on',
              )}
              tabIndex={0}
              role="img"
              aria-label={n.sub === undefined ? n.label : `${n.label} — ${n.sub}`}
              onMouseEnter={() => {
                setHov(n.id);
              }}
              onMouseLeave={() => {
                setHov(null);
              }}
              onFocus={() => {
                setHov(n.id);
              }}
              onBlur={() => {
                setHov(null);
              }}
            >
              <rect
                x={p.cx - p.w / 2}
                y={p.cy - nodeH / 2}
                width={p.w}
                height={nodeH}
                rx={n.shape === 'pill' ? nodeH / 2 : 6}
              />
              <text x={p.cx} y={n.sub === undefined ? p.cy + 4 : p.cy - 2} textAnchor="middle">
                {n.label}
              </text>
              {n.sub !== undefined && (
                <text className="r10-dg__sub" x={p.cx} y={p.cy + 12} textAnchor="middle">
                  {n.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {hint !== null && <span className="r10-dg__cap">{hint}</span>}
    </div>
  );
}
