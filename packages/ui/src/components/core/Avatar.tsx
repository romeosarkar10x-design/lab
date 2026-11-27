import type { ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import './Avatar.css';

export interface AvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Full name — drives initials + alt text. */
  readonly name: string;
  /** Image URL; falls back to initials when absent. */
  readonly src?: string;
  /** Diameter in px. Default 32. */
  readonly size?: number;
  /** Signal accent ring. */
  readonly ring?: boolean;
  /** Rounded-square instead of circle. */
  readonly square?: boolean;
}

/** Up to two initials from a name, uppercased; `'?'` for blank names. */
export function initials(name: string): string {
  const out = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join('')
    .toUpperCase();
  return out === '' ? '?' : out;
}

/** Circular (or square) avatar. Falls back to initials when `src` is absent. */
export function Avatar({
  src,
  name,
  size = 32,
  ring = false,
  square = false,
  className,
  style,
  ...rest
}: AvatarProps) {
  const cls = cx(
    'r10-avatar',
    ring && 'r10-avatar--ring',
    square && 'r10-avatar--square',
    className,
  );
  return (
    <span
      className={cls}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4), ...style }}
      {...rest}
    >
      {src === undefined ? initials(name) : <img src={src} alt={name} />}
    </span>
  );
}
