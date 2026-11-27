import { useEffect, useRef, useState, type ComponentProps, type MouseEvent } from 'react';

import { cx } from '../../lib/cx.ts';
import type { ChartBar, ChartSeries } from '../../schemas/chart.ts';
import './Chart.css';

export type { ChartBar, ChartPoint, ChartSeries } from '../../schemas/chart.ts';

const PALETTE = [
  'var(--accent-line)',
  'var(--azure-500)',
  'var(--amber-500)',
  'var(--red-500)',
] as const;
const paletteColor = (i: number): string => PALETTE[i % PALETTE.length] ?? PALETTE[0];

const identity = <T,>(x: T): T => x;

/** Round up to 1/2/5 × 10ⁿ for a tidy axis maximum. */
export function niceMax(v: number): number {
  const safe = Number.isFinite(v) && v > 0 ? v : 1;
  const p = 10 ** Math.floor(Math.log10(safe));
  const n = safe / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

interface ChartCommonProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Unit suffix for values, e.g. `'ms'`. */
  readonly unit?: string;
}

export interface LineChartProps extends ChartCommonProps {
  readonly type?: 'line';
  /** Series sharing the same x values. Validate untrusted input with `chartSeriesListSchema`. */
  readonly series: readonly ChartSeries[];
  readonly height?: number;
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly formatX?: (x: string | number) => string | number;
}

export interface BarChartProps extends ChartCommonProps {
  readonly type: 'bar';
  /** Horizontal bars. `hl` paints the bar in the accent. */
  readonly data: readonly ChartBar[];
}

/** Discriminated on `type`: line charts take `series`, bar charts take `data`. */
export type ChartProps = LineChartProps | BarChartProps;

function BarChart({ data, unit = '', className, type: _type, ...rest }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.v), 0);
  const scale = max > 0 ? max : 1;
  return (
    <div className={cx('r10-bars', className)} {...rest}>
      {data.map((d) => (
        <div className="r10-bars__row" key={d.label} title={`${d.label}: ${String(d.v)}${unit}`}>
          <span className="r10-bars__label">{d.label}</span>
          <span className="r10-bars__track">
            <span
              className="r10-bars__bar"
              style={{
                width: `${String((d.v / scale) * 100)}%`,
                background: d.hl === true ? 'var(--accent)' : 'var(--border-strong)',
              }}
            />
          </span>
          <span className="r10-bars__val">
            {d.v}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

function LineChart({
  series,
  height = 220,
  unit = '',
  xLabel,
  yLabel,
  formatX = identity,
  className,
  type: _type,
  ...rest
}: LineChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(560);
  const [hover, setHover] = useState<number | null>(null);
  const [hidden, setHidden] = useState<ReadonlySet<string>>(() => new Set());
  useEffect(() => {
    const el = ref.current;
    if (el === null || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry !== undefined) setW(Math.max(240, entry.contentRect.width));
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, []);

  const pad = { l: 46, r: 14, t: 12, b: yLabel !== undefined || xLabel !== undefined ? 36 : 26 };
  const colored = series.map((s, i) => ({ ...s, color: s.color ?? paletteColor(i) }));
  const visible = colored.filter((s) => !hidden.has(s.name));
  const xs = series[0]?.data.map((d) => d.x) ?? [];
  const ymax = niceMax(Math.max(1e-9, ...visible.flatMap((s) => s.data.map((d) => d.y))));
  const iw = w - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const X = (k: number) => pad.l + (xs.length < 2 ? iw / 2 : (k / (xs.length - 1)) * iw);
  const Y = (v: number) => pad.t + ih - (v / ymax) * ih;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * ymax);
  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const k = Math.round(((e.clientX - r.left - pad.l) / iw) * (xs.length - 1));
    setHover(k >= 0 && k < xs.length ? k : null);
  };
  const hoverX = hover === null ? undefined : xs[hover];
  const toggle = (name: string) => {
    setHidden((prev) => {
      const next = new Set(prev);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  };

  return (
    <div ref={ref} className={cx('r10-chart', className)} {...rest}>
      <svg
        width={w}
        height={height}
        role="img"
        aria-label={`Line chart: ${series.map((s) => s.name).join(', ')}`}
        onMouseMove={onMove}
        onMouseLeave={() => {
          setHover(null);
        }}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line className="r10-chart__grid" x1={pad.l} x2={w - pad.r} y1={Y(t)} y2={Y(t)} />
            <text className="r10-chart__axis" x={pad.l - 8} y={Y(t) + 3.5} textAnchor="end">
              {+t.toFixed(2)}
            </text>
          </g>
        ))}
        {xs.map((x, k) => (
          <text
            key={String(x)}
            className="r10-chart__axis"
            x={X(k)}
            y={pad.t + ih + 16}
            textAnchor="middle"
          >
            {formatX(x)}
          </text>
        ))}
        {yLabel !== undefined && (
          <text className="r10-chart__albl" x={pad.l} y={height - 2}>
            {yLabel}
            {unit === '' ? '' : ` (${unit})`}
          </text>
        )}
        {xLabel !== undefined && (
          <text className="r10-chart__albl" x={w - pad.r} y={height - 2} textAnchor="end">
            {xLabel}
          </text>
        )}
        {hover !== null && (
          <line className="r10-chart__xh" x1={X(hover)} x2={X(hover)} y1={pad.t} y2={pad.t + ih} />
        )}
        {visible.map((s) => (
          <g key={s.name}>
            <path
              className="r10-chart__line"
              stroke={s.color}
              d={s.data
                .map((d, k) => `${k === 0 ? 'M' : 'L'}${String(X(k))} ${String(Y(d.y))}`)
                .join(' ')}
            />
            {s.data.map((d, k) => (
              <circle
                key={String(d.x)}
                cx={X(k)}
                cy={Y(d.y)}
                r={hover === k ? 4.5 : 2.5}
                fill={hover === k ? s.color : 'var(--syn-bg)'}
                stroke={s.color}
                strokeWidth="2"
              />
            ))}
          </g>
        ))}
      </svg>
      {hover !== null && hoverX !== undefined && visible.length > 0 && (
        <div
          className="r10-chart__tip"
          style={{ left: X(hover), top: Math.min(...visible.map((s) => Y(s.data[hover]?.y ?? 0))) }}
        >
          <div className="r10-chart__tip-x">
            {xLabel === undefined ? '' : `${xLabel} `}
            {formatX(hoverX)}
          </div>
          {visible.map((s) => (
            <div className="r10-chart__tip-r" key={s.name}>
              <span className="r10-chart__sw" style={{ background: s.color }} />
              {s.name}:{' '}
              <b>
                {s.data[hover]?.y}
                {unit}
              </b>
            </div>
          ))}
        </div>
      )}
      {series.length > 1 && (
        <div className="r10-chart__legend">
          {colored.map((s) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={!hidden.has(s.name)}
              onClick={() => {
                toggle(s.name);
              }}
            >
              <span className="r10-chart__sw" style={{ background: s.color }} />
              {s.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Small interactive chart. `type="line"`: series share x values; hover shows a crosshair
 * + values, legend toggles series. `type="bar"`: horizontal bars from `data`.
 */
export function Chart(props: ChartProps) {
  return props.type === 'bar' ? <BarChart {...props} /> : <LineChart {...props} />;
}
