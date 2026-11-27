import { useState, type ComponentProps, type ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Checkbox } from '../forms/Checkbox.tsx';
import './TaskList.css';

export interface TaskItem {
  readonly id: string;
  readonly label: ReactNode;
  readonly done?: boolean | undefined;
  readonly meta?: string | undefined;
  readonly indent?: boolean | undefined;
}

/** Completion map keyed by task id. */
export type TaskState = Readonly<Record<string, boolean>>;

export interface TaskListProps extends Omit<
  ComponentProps<'div'>,
  'onChange' | 'children' | 'title'
> {
  readonly items: readonly TaskItem[];
  readonly title?: string;
  readonly readOnly?: boolean;
  readonly onChange?: (state: TaskState) => void;
}

export const initialTaskState = (items: readonly TaskItem[]): TaskState =>
  Object.fromEntries(items.map((t) => [t.id, t.done === true]));

/** Interactive checklist with a progress bar. */
export function TaskList({
  items,
  title = 'todo',
  readOnly = false,
  onChange,
  className,
  ...rest
}: TaskListProps) {
  const [state, setState] = useState<TaskState>(() => initialTaskState(items));
  const done = items.filter((t) => state[t.id] === true).length;
  const pct = items.length === 0 ? 0 : (done / items.length) * 100;
  const toggle = (id: string, v: boolean) => {
    const next = { ...state, [id]: v };
    setState(next);
    onChange?.(next);
  };
  return (
    <div className={cx('r10-tasks', className)} {...rest}>
      <div className="r10-tasks__h">
        <span className="r10-tasks__t">{title}</span>
        <span
          className="r10-tasks__bar"
          role="progressbar"
          aria-label={`${title} progress`}
          aria-valuemin={0}
          aria-valuemax={items.length}
          aria-valuenow={done}
        >
          <span style={{ width: `${String(pct)}%` }} />
        </span>
        <span className="r10-tasks__n">
          {done}/{items.length}
        </span>
      </div>
      <ul>
        {items.map((t) => (
          <li key={t.id} className={t.indent === true ? 'r10-tasks__sub' : undefined}>
            <Checkbox
              checked={state[t.id] === true}
              onChange={(v) => {
                toggle(t.id, v);
              }}
              label={t.label}
              disabled={readOnly}
            />
            {t.meta !== undefined && <span className="r10-tasks__meta">{t.meta}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
