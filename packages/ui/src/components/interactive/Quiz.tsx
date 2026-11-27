import { useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon } from '../core/Icon.tsx';
import './Quiz.css';

export interface QuizOption {
  readonly label: ReactNode;
  /** Mark the single right answer. Validate untrusted quizzes with `quizSchema`. */
  readonly correct?: true | undefined;
  /** Why this option is right/wrong (falls back to `explanation`). */
  readonly why?: ReactNode | undefined;
}

export interface QuizProps extends Omit<ComponentProps<'div'>, 'children'> {
  readonly question: ReactNode;
  /** 2–9 options (number keys answer). */
  readonly options: readonly QuizOption[];
  /** Fallback explanation when the picked option has no `why`. */
  readonly explanation?: ReactNode;
  readonly label?: string;
}

/** Index for a digit key `1`–`9` within `count` options, else `null`. */
export function keyToIndex(key: string, count: number): number | null {
  if (!/^[1-9]$/.test(key)) return null;
  const n = Number(key);
  return n <= count ? n - 1 : null;
}

/** Check-yourself question. One correct option; each option may carry its own `why`. Keys 1–9 answer. */
export function Quiz({
  question,
  options,
  explanation,
  label = 'check yourself',
  className,
  ...rest
}: QuizProps) {
  const [pick, setPick] = useState<number | null>(null);
  const picked = pick === null ? undefined : options[pick];
  const right = picked?.correct === true;
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (picked !== undefined) return;
    const i = keyToIndex(e.key, options.length);
    if (i !== null) setPick(i);
  };
  const status =
    picked === undefined ? `${String(options.length)} options` : right ? 'correct' : 'not quite';
  return (
    // A toolbar of answer buttons; digit keys 1–9 answer from anywhere inside it.
    <div
      className={cx('r10-quiz', className)}
      tabIndex={0}
      role="toolbar"
      aria-label={label}
      onKeyDown={onKey}
      {...rest}
    >
      <div className="r10-quiz__h">
        <Icon name="help" size={13} />
        {label}
        <b aria-live="polite">{status}</b>
      </div>
      <div className="r10-quiz__q">{question}</div>
      <div className="r10-quiz__opts">
        {options.map((o, i) => {
          const state =
            picked === undefined
              ? null
              : o.correct === true
                ? 'right'
                : i === pick
                  ? 'wrong'
                  : 'dim';
          return (
            <button
              // Options are positional (keys 1–9 map to indices).
              // eslint-disable-next-line react-x/no-array-index-key
              key={i}
              type="button"
              className={cx('r10-quiz__o', state !== null && `r10-quiz__o--${state}`)}
              disabled={picked !== undefined}
              onClick={() => {
                setPick(i);
              }}
            >
              <span className="r10-quiz__k">
                {state === 'right' ? (
                  <Icon name="check" size={13} />
                ) : state === 'wrong' ? (
                  <Icon name="x" size={13} />
                ) : (
                  i + 1
                )}
              </span>
              <span>{o.label}</span>
            </button>
          );
        })}
      </div>
      {picked !== undefined && (
        <div className={cx('r10-quiz__why', right ? 'r10-quiz__why--ok' : 'r10-quiz__why--no')}>
          <Icon name={right ? 'check-circle' : 'alert-circle'} size={16} />
          <span>{picked.why ?? explanation}</span>
          <button
            type="button"
            className="r10-quiz__retry"
            onClick={() => {
              setPick(null);
            }}
          >
            try again
          </button>
        </div>
      )}
    </div>
  );
}
