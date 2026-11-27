import React from 'react';

export interface ChartSeries { name: string; color?: string; data: { x: string | number; y: number }[]; }
export interface ChartBar { label: string; v: number; hl?: boolean; }

export interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'line' | 'bar';
  /** line: series sharing the same x values. */
  series?: ChartSeries[];
  /** bar: horizontal bars. `hl` paints the bar in the accent. */
  data?: ChartBar[];
  height?: number;
  unit?: string;
  xLabel?: string;
  yLabel?: string;
  formatX?: (x: string | number) => string | number;
}

/** Interactive line chart (crosshair tooltip, toggleable legend) or horizontal bar chart. */
export function Chart(props: ChartProps): JSX.Element;
