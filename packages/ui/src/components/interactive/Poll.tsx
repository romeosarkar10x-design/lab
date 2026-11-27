import { useState, type ComponentProps, type ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon } from '../core/Icon.tsx';
import './Poll.css';

export interface PollOption {
  readonly label: ReactNode;
  readonly votes?: number | undefined;
}

interface PollBaseProps extends Omit<ComponentProps<'div'>, 'children'> {
  readonly question: ReactNode;
  readonly options: readonly PollOption[];
  /** Footer note, e.g. "closes in 3 days". */
  readonly closes?: string;
  /** Tighter, sunken variant for use inside comments. */
  readonly compact?: boolean;
  /** Fires with the selected option indices (empty = retracted). */
  readonly onVote?: (indices: readonly number[]) => void;
}

/** Single choice: `defaultVote` is one index. */
export type PollSingleProps = PollBaseProps & {
  readonly multi?: false;
  readonly defaultVote?: number;
};
/** Multiple choice: `defaultVote` is a list of indices. */
export type PollMultiProps = PollBaseProps & {
  readonly multi: true;
  readonly defaultVote?: readonly number[];
};
export type PollProps = PollSingleProps | PollMultiProps;

/** Selection after toggling option `i`. Pure. */
export function toggleVote(mine: readonly number[], i: number, multi: boolean): readonly number[] {
  if (multi) return mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i];
  return mine[0] === i ? [] : [i];
}

/** Vote counts including the reader's own picks, plus total and percentages. */
export function tally(options: readonly PollOption[], mine: readonly number[]) {
  const counts = options.map((o, i) => (o.votes ?? 0) + (mine.includes(i) ? 1 : 0));
  const total = counts.reduce((a, b) => a + b, 0);
  const percents = counts.map((c) => (total === 0 ? 0 : Math.round((c / total) * 100)));
  return { counts, total, percents, lead: Math.max(0, ...counts) } as const;
}

/** Reader poll for posts or comments. Results show after voting; vote can be changed. */
export function Poll({
  question,
  options,
  multi = false,
  closes,
  compact = false,
  defaultVote,
  onVote,
  className,
  ...rest
}: PollProps) {
  const [mine, setMine] = useState<readonly number[]>(() =>
    defaultVote === undefined ? [] : typeof defaultVote === 'number' ? [defaultVote] : defaultVote,
  );
  const voted = mine.length > 0;
  const { counts, total, percents, lead } = tally(options, mine);
  const vote = (next: readonly number[]) => {
    setMine(next);
    onVote?.(next);
  };
  return (
    <div className={cx('r10-poll', compact && 'r10-poll--compact', className)} {...rest}>
      <div className="r10-poll__h">
        <Icon name="chart-bar" size={12} />
        poll{multi ? ' · pick any' : ''}
      </div>
      <div className="r10-poll__q">{question}</div>
      <div className="r10-poll__opts" role={multi ? 'group' : 'radiogroup'}>
        {options.map((o, i) => {
          const on = mine.includes(i);
          const pc = percents[i] ?? 0;
          return (
            <button
              // Options are positional (votes are reported by index).
              // eslint-disable-next-line react-x/no-array-index-key
              key={i}
              type="button"
              role={multi ? 'checkbox' : 'radio'}
              aria-checked={on}
              onClick={() => {
                vote(toggleVote(mine, i, multi));
              }}
              className={cx(
                'r10-poll__o',
                on && 'r10-poll__o--mine',
                voted && counts[i] === lead && 'r10-poll__o--lead',
              )}
            >
              <span className="r10-poll__fill" style={{ width: voted ? `${String(pc)}%` : 0 }} />
              <span className={cx('r10-poll__mk', multi && 'r10-poll__mk--sq')}>
                {on && <Icon name="check" size={11} strokeWidth={3} />}
              </span>
              <span className="r10-poll__l">{o.label}</span>
              {voted && <span className="r10-poll__pc">{pc}%</span>}
            </button>
          );
        })}
      </div>
      <div className="r10-poll__f">
        <span>
          {total} {total === 1 ? 'vote' : 'votes'}
        </span>
        {voted && (
          <button
            type="button"
            onClick={() => {
              vote([]);
            }}
          >
            retract
          </button>
        )}
        {closes !== undefined && <span>{closes}</span>}
      </div>
    </div>
  );
}
