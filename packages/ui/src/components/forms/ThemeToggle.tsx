import { useCallback, useSyncExternalStore } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import './ThemeToggle.css';

export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export const isTheme = (v: unknown): v is Theme => v === 'light' || v === 'dark';

const rootOf = (el: HTMLElement | null | undefined): HTMLElement => el ?? document.documentElement;

/** Current `data-theme` of `el` (default: document root), or `'light'`. SSR-safe. */
export function readTheme(el?: HTMLElement | null): Theme {
  if (typeof document === 'undefined') return 'light';
  const attr = rootOf(el).getAttribute('data-theme');
  return isTheme(attr) ? attr : 'light';
}

/** Subscribe to `data-theme` changes on `el` — stays in sync with any other toggler. */
export function useDomTheme(el?: HTMLElement | null): Theme {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mo = new MutationObserver(onChange);
      mo.observe(rootOf(el), { attributes: true, attributeFilter: ['data-theme'] });
      return () => {
        mo.disconnect();
      };
    },
    [el],
  );
  return useSyncExternalStore(
    subscribe,
    () => readTheme(el),
    () => 'light',
  );
}

export interface ThemeToggleProps {
  /** Controlled theme. Omit for uncontrolled (reads/writes `data-theme`). */
  readonly value?: Theme;
  readonly onChange?: (theme: Theme) => void;
  /** Element whose `data-theme` is set. Default: document root. */
  readonly target?: HTMLElement | null;
  readonly size?: 'md' | 'lg';
  readonly className?: string;
}

const CELLS = [
  { theme: 'light', icon: 'sun', label: 'Light' },
  { theme: 'dark', icon: 'moon', label: 'Dark' },
] as const satisfies readonly { theme: Theme; icon: IconName; label: string }[];

/** Light/ink segmented theme toggle. */
export function ThemeToggle({ value, onChange, target, size = 'md', className }: ThemeToggleProps) {
  const domTheme = useDomTheme(target);
  const current = value ?? domTheme;
  const apply = (t: Theme) => {
    if (value === undefined) rootOf(target).setAttribute('data-theme', t);
    onChange?.(t);
  };
  return (
    <div
      className={cx('r10-tt', size === 'lg' && 'r10-tt--lg', className)}
      role="group"
      aria-label="Color theme"
    >
      {CELLS.map((c) => (
        <button
          key={c.theme}
          type="button"
          className={cx('r10-tt__cell', current === c.theme && 'r10-tt__cell--on')}
          aria-pressed={current === c.theme}
          aria-label={c.label}
          onClick={() => {
            apply(c.theme);
          }}
        >
          <Icon name={c.icon} size={15} />
        </button>
      ))}
    </div>
  );
}
