import type { ComponentProps, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import './Figure.css';

interface FigureBaseProps extends ComponentProps<'figure'> {
  /** Figure number — rendered as "FIG. NN". Default 1. */
  readonly index?: number;
  readonly caption?: ReactNode;
  /** Show corner registration ticks. Default true. */
  readonly corners?: boolean;
}

/** Either an image (`src` + required `alt`) or arbitrary `children` (e.g. a diagram) in the frame. */
export type FigureProps = FigureBaseProps &
  (
    | { readonly src: string; readonly alt: string; readonly children?: never }
    | { readonly src?: never; readonly alt?: never; readonly children: ReactNode }
  );

/** Two-digit, zero-padded figure number. */
export const padIndex = (n: number): string => String(n).padStart(2, '0');

/** Framed figure with grid-paper backing, corner ticks, and a "FIG. NN" caption. */
export function Figure({
  index = 1,
  caption,
  src,
  alt,
  children,
  corners = true,
  className,
  ...rest
}: FigureProps) {
  return (
    <figure className={cx('r10-figure', className)} {...rest}>
      <div className="r10-figure__frame">
        {corners && (
          <>
            <span className="r10-figure__corner r10-figure__corner--tl" />
            <span className="r10-figure__corner r10-figure__corner--tr" />
            <span className="r10-figure__corner r10-figure__corner--bl" />
            <span className="r10-figure__corner r10-figure__corner--br" />
          </>
        )}
        {src === undefined ? children : <img src={src} alt={alt} />}
      </div>
      {caption !== undefined && (
        <figcaption className="r10-figure__cap">
          <span className="r10-figure__lbl">Fig.&nbsp;{padIndex(index)}</span>
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
