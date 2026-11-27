import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import { Kbd } from '../core/Kbd.tsx';
import './ContextMenu.css';

export interface ContextMenuAction {
  readonly label: ReactNode;
  readonly icon?: IconName;
  /** `+`-joined shortcut, e.g. "Cmd+C". */
  readonly shortcut?: string;
  readonly hint?: string;
  readonly disabled?: boolean;
  readonly onSelect?: () => void;
}
export interface ContextMenuHeading {
  readonly heading: string;
}
export type ContextMenuItem = ContextMenuAction | ContextMenuHeading | 'divider';

export const isAction = (it: ContextMenuItem): it is ContextMenuAction =>
  typeof it === 'object' && !('heading' in it);

export interface ContextMenuProps extends Omit<ComponentProps<'div'>, 'children' | 'role'> {
  /** Viewport coordinates (`e.clientX` / `e.clientY`). Clamped to stay on screen. */
  readonly x: number;
  readonly y: number;
  readonly items: readonly ContextMenuItem[];
  /** Header describing what was right-clicked. */
  readonly context?: {
    readonly icon?: IconName;
    readonly label: ReactNode;
    readonly quote?: string;
  };
  readonly footer?: ReactNode;
  readonly onClose?: () => void;
}

/** Indices of enabled actions, in order. */
export function actionableIndices(items: readonly ContextMenuItem[]): readonly number[] {
  return items.flatMap((it, i) => (isAction(it) && it.disabled !== true ? [i] : []));
}

/** Next highlighted index when moving `delta` (±1) through `actionable`, wrapping around. */
export function step(actionable: readonly number[], current: number, delta: 1 | -1): number {
  if (actionable.length === 0) return -1;
  const k = actionable.indexOf(current);
  const from = k === -1 ? (delta === 1 ? -1 : 0) : k;
  return actionable[(from + delta + actionable.length) % actionable.length] ?? -1;
}

/**
 * Custom right-click menu. Positioned at (x, y) in viewport coords and clamped to the viewport.
 * Arrow keys move, Enter selects, Esc / outside click / scroll / blur closes.
 */
export function ContextMenu({
  x,
  y,
  items,
  context,
  footer,
  onClose,
  className,
  style,
  ...rest
}: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ left: x, top: y });
  const [act, setAct] = useState(-1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el === null) return;
    const r = el.getBoundingClientRect();
    el.focus({ preventScroll: true });
    // Measure-then-position must happen before paint.

    setPos({
      left: Math.max(8, Math.min(x, window.innerWidth - r.width - 8)),
      top: y + r.height > window.innerHeight - 8 ? Math.max(8, y - r.height) : y,
    });
  }, [x, y]);

  useEffect(() => {
    const close = () => onClose?.();
    const select = (it: ContextMenuItem | undefined) => {
      if (it !== undefined && isAction(it)) it.onSelect?.();
      close();
    };
    const down = (e: MouseEvent) => {
      if (ref.current !== null && e.target instanceof Node && !ref.current.contains(e.target))
        close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setAct(step(actionableIndices(items), act, e.key === 'ArrowDown' ? 1 : -1));
      } else if (e.key === 'Enter' && act >= 0) {
        e.preventDefault();
        select(items[act]);
      }
    };
    // Defer so the opening right-click doesn't immediately close the menu.
    const t = setTimeout(() => {
      document.addEventListener('mousedown', down);
    }, 0);
    document.addEventListener('keydown', key);
    window.addEventListener('scroll', close, { passive: true, once: true });
    window.addEventListener('blur', close, { once: true });
    return () => {
      clearTimeout(t);
      document.removeEventListener('mousedown', down);
      document.removeEventListener('keydown', key);
      window.removeEventListener('scroll', close);
      window.removeEventListener('blur', close);
    };
  }, [act, items, onClose]);

  return (
    <div
      ref={ref}
      role="menu"
      tabIndex={-1}
      className={cx('r10-cm', className)}
      style={{ ...style, ...pos }}
      onContextMenu={(e) => {
        e.preventDefault();
      }}
      {...rest}
    >
      {context !== undefined && (
        <div className="r10-cm__ctx">
          <div className="r10-cm__ctx-k">
            {context.icon !== undefined && <Icon name={context.icon} size={11} />}
            {context.label}
          </div>
          {context.quote !== undefined && <div className="r10-cm__ctx-q">“{context.quote}”</div>}
        </div>
      )}
      {items.map((it, i) => {
        // Items are positional (keyboard index); index keys are correct.
        const key = String(i);
        if (it === 'divider') return <div key={key} className="r10-cm__sep" role="separator" />;
        if (!isAction(it)) {
          return (
            <div key={key} className="r10-cm__h" role="presentation">
              {it.heading}
            </div>
          );
        }
        return (
          <button
            key={key}
            type="button"
            role="menuitem"
            disabled={it.disabled}
            className={cx('r10-cm__i', act === i && 'r10-cm__i--on')}
            onMouseEnter={() => {
              setAct(i);
            }}
            onMouseLeave={() => {
              setAct(-1);
            }}
            onClick={() => {
              it.onSelect?.();
              onClose?.();
            }}
          >
            <Icon name={it.icon ?? 'chevron-right'} size={15} />
            <span className="r10-cm__i-l">{it.label}</span>
            {it.hint !== undefined && <span className="r10-cm__i-hint">{it.hint}</span>}
            {it.shortcut !== undefined && <Kbd keys={it.shortcut} />}
          </button>
        );
      })}
      {footer !== undefined && <div className="r10-cm__foot">{footer}</div>}
    </div>
  );
}
