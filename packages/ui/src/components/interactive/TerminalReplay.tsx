import { useEffect, useRef, useState, type ComponentProps, type CSSProperties } from 'react';

import { cx } from '../../lib/cx.ts';
import type { TerminalStep } from '../../schemas/interactive.ts';
import { Icon } from '../core/Icon.tsx';
import './TerminalReplay.css';

export type { TerminalStep } from '../../schemas/interactive.ts';

export const SPEEDS = [1, 2, 4] as const;
export type Speed = (typeof SPEEDS)[number];
const nextSpeed = (s: Speed): Speed => (s === 1 ? 2 : s === 2 ? 4 : 1);

const isCommand = (s: TerminalStep): s is Extract<TerminalStep, { cmd: string }> => 'cmd' in s;

export interface TerminalReplayProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /** Validate untrusted scripts with `terminalScriptSchema`. */
  readonly steps: readonly TerminalStep[];
  readonly title?: string;
  readonly prompt?: string;
  /** Min body height in px (keeps layout stable while replaying). */
  readonly height?: number;
  /** Start when scrolled into view. Default true. */
  readonly autoPlay?: boolean;
}

type HeightStyle = CSSProperties & Record<'--r10-term-h', string>;

/**
 * Replays a recorded terminal session. Commands type out character by character;
 * starts when scrolled into view. Play/pause, restart, 1×/2×/4× speed.
 */
export function TerminalReplay({
  steps,
  title = 'zsh',
  prompt = '$',
  height = 180,
  autoPlay = true,
  className,
  style,
  ...rest
}: TerminalReplayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>(1);
  const current = steps[step];
  const done = current === undefined;

  useEffect(() => {
    const el = ref.current;
    if (!autoPlay || el === null || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting === true) {
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
    };
  }, [autoPlay]);

  useEffect(() => {
    if (!playing || current === undefined) return;
    let t: ReturnType<typeof setTimeout>;
    if (isCommand(current) && chars < current.cmd.length) {
      t = setTimeout(
        () => {
          setChars((n) => n + 1);
        },
        (28 + Math.random() * 40) / speed,
      );
    } else {
      const pause = isCommand(current) ? 380 : (current.delay ?? 140);
      t = setTimeout(() => {
        setStep((n) => n + 1);
        setChars(0);
      }, pause / speed);
    }
    return () => {
      clearTimeout(t);
    };
  }, [playing, current, chars, speed]);

  const isPlaying = playing && !done;
  const restart = () => {
    setStep(0);
    setChars(0);
    setPlaying(true);
  };
  const bodyStyle: HeightStyle = { '--r10-term-h': `${String(height)}px`, ...style };
  const shown = steps.slice(0, step + 1);
  const pct = (Math.min(step, steps.length) / Math.max(1, steps.length)) * 100;

  return (
    <div ref={ref} className={cx('r10-term', className)} style={bodyStyle} {...rest}>
      <div className="r10-term__bar">
        <div className="r10-term__dots">
          <span className="r10-term__dot" />
          <span className="r10-term__dot" />
          <span className="r10-term__dot" />
        </div>
        <span className="r10-term__t">{title}</span>
        <span className="r10-term__sp" />
        <button
          type="button"
          className="r10-term__btn"
          onClick={() => {
            setSpeed(nextSpeed);
          }}
          title="Speed"
          aria-label={`Speed ${String(speed)}×`}
        >
          {speed}×
        </button>
        <button type="button" className="r10-term__btn" onClick={restart} aria-label="Restart">
          <Icon name="refresh" size={13} />
        </button>
        <button
          type="button"
          className="r10-term__btn"
          onClick={() => {
            if (done) restart();
            else setPlaying((p) => !p);
          }}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          <Icon name={isPlaying ? 'pause' : 'play'} size={13} />
        </button>
      </div>
      <div className="r10-term__prog">
        <span style={{ width: `${String(pct)}%` }} />
      </div>
      <div className="r10-term__body" aria-live="polite">
        {shown.map((st, k) => {
          const isCurrent = k === step;
          const key = String(k);
          if (isCommand(st)) {
            return (
              <div key={key}>
                <span className="r10-term__p">{prompt} </span>
                <span className="r10-term__cmd">{isCurrent ? st.cmd.slice(0, chars) : st.cmd}</span>
                {isCurrent && <span className="r10-term__cur" />}
              </div>
            );
          }
          if (isCurrent) return null;
          return (
            <div
              key={key}
              className={cx('r10-term__out', st.tone !== undefined && `r10-term__${st.tone}`)}
            >
              {st.out}
            </div>
          );
        })}
        {done && (
          <div>
            <span className="r10-term__p">{prompt} </span>
            <span className="r10-term__cur" />
          </div>
        )}
      </div>
    </div>
  );
}
