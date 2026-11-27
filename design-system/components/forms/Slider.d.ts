import React from 'react';

export interface SliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (v: number) => void;
  /** Format the readout, e.g. v => v + ' KB'. */
  format?: (v: number) => React.ReactNode;
  /** Tick labels spread under the track. */
  marks?: React.ReactNode[];
}

/** Labeled range slider with live value readout. */
export function Slider(props: SliderProps): JSX.Element;
