import { Fragment, type ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import './Kbd.css';

/** Split a `+`-joined shortcut ("Cmd + K") into trimmed, non-empty keys. */
export function parseKeys(keys: string): readonly string[] {
  return keys
    .split('+')
    .map((k) => k.trim())
    .filter((k) => k !== '');
}

export type KbdProps = Omit<ComponentProps<'kbd'>, 'children' | 'ref'> &
  (
    | {
        /** `+`-joined shortcut, e.g. "Cmd+K" — renders separate keycaps. */
        readonly keys: string;
        readonly children?: never;
      }
    | { readonly keys?: never; readonly children: ComponentProps<'kbd'>['children'] }
  );

/** Keycap. Pass `keys="Cmd+K"` for a chord, or a single key as children. */
export function Kbd({ keys, children, className, ...rest }: KbdProps) {
  if (keys !== undefined) {
    return (
      <span className={cx('r10-kbd-group', className)} {...rest}>
        {parseKeys(keys).map((k, i) => (
          <Fragment key={`${String(i)}-${k}`}>
            {i > 0 && <span className="r10-kbd-plus">+</span>}
            <kbd className="r10-kbd">{k}</kbd>
          </Fragment>
        ))}
      </span>
    );
  }
  return (
    <kbd className={cx('r10-kbd', className)} {...rest}>
      {children}
    </kbd>
  );
}
