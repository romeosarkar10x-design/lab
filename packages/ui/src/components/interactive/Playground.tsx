import { Result } from 'neverthrow';
import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react';

import { cx } from '../../lib/cx.ts';
import { highlightLine } from '../content/CodeBlock.tsx';
import { Icon } from '../core/Icon.tsx';
import { stripTypes } from './stripTypes.ts';
import './Playground.css';

export { stripTypes } from './stripTypes.ts';

export type PlaygroundLang = 'js' | 'ts';
export type PlaygroundSources = Readonly<Partial<Record<PlaygroundLang, string>>>;

export interface ConsoleLine {
  readonly kind: 'log' | 'err' | 'idle';
  readonly text: string;
}

const show = (v: unknown): string => {
  if (typeof v === 'string') return v;
  return Result.fromThrowable(
    () => JSON.stringify(v),
    () => String(v),
  )().unwrapOr(String(v));
};

/**
 * Run a snippet with a captured `console`. Errors become `err` lines — never thrown.
 * NOTE: executes arbitrary code in the page (by design, for author-written demos).
 */
export function runSnippet(source: string, lang: PlaygroundLang): readonly ConsoleLine[] {
  const logs: ConsoleLine[] = [];
  const push =
    (kind: ConsoleLine['kind']) =>
    (...args: readonly unknown[]) => {
      logs.push({ kind, text: args.map(show).join(' ') });
    };
  const js = lang === 'ts' ? stripTypes(source) : source;
  const run = Result.fromThrowable(
    () => {
      // eslint-disable-next-line @typescript-eslint/no-implied-eval
      const fn = new Function('console', js) as (
        c: Pick<Console, 'log' | 'info' | 'warn' | 'error'>,
      ) => unknown;
      fn({ log: push('log'), info: push('log'), warn: push('log'), error: push('err') });
    },
    (e) => (e instanceof Error ? e.message : String(e)),
  );
  run().mapErr((message) => logs.push({ kind: 'err', text: message }));
  return logs.length > 0 ? logs : [{ kind: 'idle', text: '(no output)' }];
}

interface PlaygroundBaseProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  readonly title?: string;
  readonly autoRun?: boolean;
}

/** One source: `code` in `lang`. */
export type PlaygroundSingleProps = PlaygroundBaseProps & {
  readonly code: string;
  readonly lang?: PlaygroundLang;
  readonly languages?: never;
};
/** Several sources (`languages`) with a language switch. */
export type PlaygroundMultiProps = PlaygroundBaseProps & {
  readonly languages: PlaygroundSources;
  /** Initially selected language. */
  readonly lang?: PlaygroundLang;
  readonly code?: never;
};
export type PlaygroundProps = PlaygroundSingleProps | PlaygroundMultiProps;

const IDLE: readonly ConsoleLine[] = [
  { kind: 'idle', text: 'press run to execute in your browser' },
];

/** Editable, runnable JS/TS snippet with captured console output. ⌘/Ctrl+Enter runs. */
export function Playground({
  code,
  lang,
  languages,
  title = 'playground',
  autoRun = false,
  className,
  ...rest
}: PlaygroundProps) {
  const initial: PlaygroundSources = languages ?? { [lang ?? 'ts']: code };
  const keys = (['ts', 'js'] as const).filter((k) => initial[k] !== undefined);
  const [cur, setCur] = useState<PlaygroundLang>(
    lang !== undefined && keys.includes(lang) ? lang : (keys[0] ?? 'ts'),
  );
  const [sources, setSources] = useState<PlaygroundSources>(initial);
  const [out, setOut] = useState<readonly ConsoleLine[] | null>(null);
  const [ms, setMs] = useState<string | null>(null);
  const caret = useRef<number | null>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const src = sources[cur] ?? '';

  const run = () => {
    const t0 = performance.now();
    const lines = runSnippet(src, cur);
    setMs((performance.now() - t0).toFixed(1));
    setOut(lines);
  };
  const runOnMount = useRef(autoRun);
  useEffect(() => {
    if (!runOnMount.current) return;
    runOnMount.current = false;
    const t0 = performance.now();
    const lines = runSnippet(src, cur);
    // Mount-only auto-run.
    setMs((performance.now() - t0).toFixed(1));
    setOut(lines);
  }, [src, cur]);
  useEffect(() => {
    if (caret.current === null || textarea.current === null) return;
    textarea.current.selectionStart = caret.current;
    textarea.current.selectionEnd = caret.current;
    caret.current = null;
  });

  const edit = (value: string) => {
    setSources((s) => ({ ...s, [cur]: value }));
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    } else if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      const { selectionStart: s, selectionEnd: en } = e.currentTarget;
      caret.current = s + 2;
      edit(`${src.slice(0, s)}  ${src.slice(en)}`);
    }
  };
  const lines = src.split('\n');

  return (
    <div className={cx('r10-pg', className)} {...rest}>
      <div className="r10-pg__bar">
        <span className="r10-pg__title">
          <span className="r10-pg__live">live</span>
          {title}
        </span>
        <span className="r10-pg__sp" />
        {keys.length > 1 && (
          <div className="r10-pg__langs" role="group" aria-label="Language">
            {keys.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={k === cur}
                className={cx('r10-pg__lang', k === cur && 'r10-pg__lang--on')}
                onClick={() => {
                  setCur(k);
                }}
              >
                {k}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          className="r10-pg__btn"
          onClick={() => {
            setSources(initial);
            setOut(null);
            setMs(null);
          }}
          title="Reset"
          aria-label="Reset"
        >
          <Icon name="refresh" size={13} />
        </button>
        <button
          type="button"
          className="r10-pg__btn r10-pg__btn--run"
          onClick={run}
          title="Run (⌘↵)"
        >
          <Icon name="play" size={12} />
          run
        </button>
      </div>
      <div className="r10-pg__ed">
        <div className="r10-pg__gut" aria-hidden="true">
          {lines.map((_, i) => (
            // Gutter rows are line numbers — position is identity.
            // eslint-disable-next-line react-x/no-array-index-key
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre
          aria-hidden="true"
          dangerouslySetInnerHTML={{
            __html: `${lines.map((l) => highlightLine(l, cur)).join('\n')}\n`,
          }}
        />
        <textarea
          ref={textarea}
          spellCheck={false}
          value={src}
          onChange={(e) => {
            edit(e.target.value);
          }}
          onKeyDown={onKey}
          aria-label="Code editor"
        />
      </div>
      <div className="r10-pg__out">
        <div className="r10-pg__out-h">
          <Icon name="terminal" size={12} />
          <span>console</span>
          <span>{ms === null ? '⌘↵ to run' : `${ms} ms`}</span>
        </div>
        <div className="r10-pg__out-b" role="log" aria-label="Console output">
          {(out ?? IDLE).map((l, i) => (
            <div
              // Output lines are an append-only log.
              // eslint-disable-next-line react-x/no-array-index-key
              key={i}
              className={cx(
                'r10-pg__ln',
                l.kind === 'err' && 'r10-pg__ln--err',
                l.kind === 'idle' && 'r10-pg__ln--idle',
              )}
            >
              {l.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
