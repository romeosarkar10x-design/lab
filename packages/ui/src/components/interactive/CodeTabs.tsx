import { useEffect, useState, type ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import { readStorage, writeStorage } from '../../lib/storage.ts';
import { CodeBlock, type CodeBlockProps } from '../content/CodeBlock.tsx';
import './CodeTabs.css';

const STORAGE_KEY = 'r10-code-lang';
const SYNC_EVENT = 'r10-code-lang';

export interface CodeTab {
  /** Tab label; also the sync key across the page. Must be unique within `tabs`. */
  readonly label: string;
  readonly code: string;
  /** Language for highlighting. Defaults to `label`. */
  readonly lang?: string | undefined;
  readonly filename?: string | undefined;
  readonly highlightLines?: readonly number[] | undefined;
}

/** At least one tab — enforced by the type. */
export type CodeTabList = readonly [CodeTab, ...CodeTab[]];

declare global {
  interface WindowEventMap {
    [SYNC_EVENT]: CustomEvent<string>;
  }
}

export interface CodeTabsProps extends Omit<ComponentProps<'div'>, 'children'> {
  readonly tabs: CodeTabList;
  /** Picking a language switches every synced CodeTabs on the page and is remembered. Default true. */
  readonly sync?: boolean;
  readonly defaultIndex?: number;
  /** Extra props forwarded to the inner CodeBlock. */
  readonly codeProps?: Pick<CodeBlockProps, 'showLineNumbers' | 'copyable'>;
}

/** Same snippet in several languages, with page-wide language sync. */
export function CodeTabs({
  tabs,
  sync = true,
  defaultIndex = 0,
  codeProps,
  className,
  ...rest
}: CodeTabsProps) {
  const indexOf = (label: string | null) => tabs.findIndex((t) => t.label === label);
  const [idx, setIdx] = useState(() => {
    if (!sync) return defaultIndex;
    const i = readStorage(STORAGE_KEY).map(indexOf).unwrapOr(-1);
    return i >= 0 ? i : defaultIndex;
  });
  useEffect(() => {
    if (!sync) return;
    const on = (e: CustomEvent<string>) => {
      const i = tabs.findIndex((t) => t.label === e.detail);
      if (i >= 0) setIdx(i);
    };
    window.addEventListener(SYNC_EVENT, on);
    return () => {
      window.removeEventListener(SYNC_EVENT, on);
    };
  }, [sync, tabs]);
  const pick = (i: number, label: string) => {
    setIdx(i);
    if (!sync) return;
    // Persisting is best-effort; sync still works when storage is blocked.
    void writeStorage(STORAGE_KEY, label);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: label }));
  };
  const t = tabs[idx] ?? tabs[0];
  return (
    <div className={cx('r10-ctabs', className)} {...rest}>
      <div className="r10-ctabs__bar" role="tablist">
        {tabs.map((tb, i) => (
          <button
            key={tb.label}
            role="tab"
            aria-selected={i === idx}
            type="button"
            className={cx('r10-ctabs__tab', i === idx && 'r10-ctabs__tab--on')}
            onClick={() => {
              pick(i, tb.label);
            }}
          >
            {tb.label}
          </button>
        ))}
        {sync && <span className="r10-ctabs__sync">synced across page</span>}
      </div>
      <CodeBlock
        key={t.label}
        role="tabpanel"
        code={t.code}
        lang={t.lang ?? t.label}
        {...(t.filename === undefined ? {} : { filename: t.filename })}
        {...(t.highlightLines === undefined ? {} : { highlightLines: t.highlightLines })}
        {...codeProps}
      />
    </div>
  );
}
