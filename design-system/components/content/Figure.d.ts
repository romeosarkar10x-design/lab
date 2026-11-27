import React from 'react';

export interface FigureProps extends React.HTMLAttributes<HTMLElement> {
  /** Figure number — rendered as "FIG. NN". */
  index?: number;
  caption?: React.ReactNode;
  /** Image source; otherwise render `children` (e.g. a diagram) in the frame. */
  src?: string;
  alt?: string;
  /** Show corner registration ticks. Default true. */
  corners?: boolean;
}

/** Framed figure on grid paper with a "FIG. NN" caption. */
export function Figure(props: FigureProps): JSX.Element;
