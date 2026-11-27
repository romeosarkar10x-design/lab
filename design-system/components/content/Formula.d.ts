import React from 'react';

export interface FormulaProps extends React.HTMLAttributes<HTMLElement> {
  /** TeX subset: \frac{a}{b} \sqrt{x} x^2 x_{i} \log \lfloor \le \Theta greek letters, {groups}. */
  tex: string;
  /** Display (centered, framed) instead of inline. */
  block?: boolean;
  /** Equation number shown on the right in block mode. */
  number?: number | string;
}

/** Math formula. In production swap the renderer for KaTeX; the API stays the same. */
export function Formula(props: FormulaProps): JSX.Element;
