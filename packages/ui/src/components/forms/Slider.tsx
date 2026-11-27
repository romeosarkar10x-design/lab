import type { ComponentProps, CSSProperties, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { useControllable } from '../../lib/useControllable.ts';
import './Slider.css';

export interface SliderProps extends Omit<
  ComponentProps<'div'>,
  'onChange' | 'defaultValue' | 'children'
> {
  /** Visible label; also the range input's accessible name. */
  readonly label: string;
  readonly value?: number;
  readonly defaultValue?: number;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly onChange?: (v: number) => void;
  /** Format the readout, e.g. `(v) => \`${v} KB\``. */
  readonly format?: (v: number) => ReactNode;
  /** Tick labels spread under the track. */
  readonly marks?: readonly string[];
}

/** Fill percentage of `v` within `[min, max]`, clamped to 0–100. */
export function percentOf(v: number, min: number, max: number): number {
  if (max <= min) return 0;
  return Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));
}

type FillStyle = CSSProperties & Record<'--p', string>;

/** Labeled range slider with live value readout — the input for parameter demos. */
export function Slider({
  label,
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  format = String,
  marks,
  className,
  ...rest
}: SliderProps) {
  const [v, set] = useControllable(value, defaultValue ?? min, onChange);
  const fill: FillStyle = { '--p': `${String(percentOf(v, min, max))}%` };
  return (
    <div className={cx('r10-sl', className)} {...rest}>
      <div className="r10-sl__top">
        <span className="r10-sl__l">{label}</span>
        <span className="r10-sl__v">{format(v)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        style={fill}
        aria-label={label}
        onChange={(e) => {
          set(e.target.valueAsNumber);
        }}
      />
      {marks !== undefined && (
        <div className="r10-sl__marks">
          {marks.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      )}
    </div>
  );
}
