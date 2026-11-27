import { cx, Icon, Kbd, readTheme, type IconName } from '@romeosarkar10x-lab/ui';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

import { useApp } from '../context.tsx';
import { BUILDS, EXPERIMENTS, POSTS, fmtDate } from '../data/content.ts';
import type { Route } from '../router.ts';

type Group = 'notes' | 'lab' | 'builds' | 'pages' | 'actions';

interface Item {
  readonly id: string;
  readonly group: Group;
  readonly title: string;
  readonly meta: string;
  readonly icon: IconName;
  /** Lower-cased text the query is matched against. */
  readonly haystack: string;
  readonly run: { readonly kind: 'go'; readonly to: Route } | { readonly kind: 'theme' };
}

const GROUP_LABEL = {
  notes: 'field notes',
  lab: 'experiments',
  builds: 'builds',
  pages: 'pages',
  actions: 'actions',
} as const satisfies Record<Group, string>;
const GROUPS = ['notes', 'lab', 'builds', 'pages', 'actions'] as const satisfies readonly Group[];

const hay = (...parts: readonly string[]) => parts.join(' ').toLowerCase();

const ITEMS: readonly Item[] = [
  ...POSTS.map((p): Item => ({
    id: `n-${p.slug}`,
    group: 'notes',
    title: p.title,
    meta: fmtDate(p.date),
    icon: 'file-text',
    haystack: hay(p.title, ...p.tags),
    run: { kind: 'go', to: { page: 'post', slug: p.slug } },
  })),
  ...EXPERIMENTS.map((x): Item => ({
    id: `x-${x.slug}`,
    group: 'lab',
    title: x.title,
    meta: x.status,
    icon: x.icon,
    haystack: hay(x.title, x.question, x.status, ...x.tags),
    run: { kind: 'go', to: { page: 'experiment', slug: x.slug } },
  })),
  ...BUILDS.map((b): Item => ({
    id: `b-${b.slug}`,
    group: 'builds',
    title: b.title,
    meta: b.version,
    icon: 'folder',
    haystack: hay(b.title, b.desc, b.lang),
    run: { kind: 'go', to: { page: 'build', slug: b.slug } },
  })),
  ...(
    [
      ['home', 'home', 'terminal'],
      ['notes', 'all field notes', 'book-open'],
      ['lab', 'the lab', 'zap'],
      ['builds', 'all builds', 'folder'],
      ['about', 'about', 'info'],
    ] as const
  ).map(([page, title, icon]): Item => ({
    id: `p-${page}`,
    group: 'pages',
    title,
    meta: 'page',
    icon,
    haystack: hay(title, page),
    run: { kind: 'go', to: { page } },
  })),
  {
    id: 'a-theme',
    group: 'actions',
    title: 'toggle light / ink theme',
    meta: 'action',
    icon: 'moon',
    haystack: hay('toggle theme dark light ink'),
    run: { kind: 'theme' },
  },
];

export function filterItems(query: string): readonly Item[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = ITEMS.filter((it) => words.every((w) => it.haystack.includes(w)));
  // Keep group order stable so ↑/↓ walks the list top to bottom.
  return GROUPS.flatMap((g) => hits.filter((it) => it.group === g));
}

export interface CommandPaletteProps {
  readonly initialQuery: string;
  readonly onClose: () => void;
}

/** ⌘K palette: a modal `<dialog>` with an ARIA combobox over notes, experiments, builds and pages. */
export function CommandPalette({ initialQuery, onClose }: CommandPaletteProps) {
  const { navigate } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [sel, setSel] = useState(0);
  const listId = useId();
  const results = filterItems(query);
  const active = results[Math.min(sel, results.length - 1)];

  useEffect(() => {
    const dlg = dialogRef.current;
    if (dlg === null) return;
    dlg.showModal();
    inputRef.current?.focus();
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === dlg) onClose();
    };
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('click', onBackdrop);
    return () => {
      dlg.removeEventListener('close', onClose);
      dlg.removeEventListener('click', onBackdrop);
    };
  }, [onClose]);

  const run = (it: Item) => {
    switch (it.run.kind) {
      case 'go':
        navigate(it.run.to);
        break;
      case 'theme':
        document.documentElement.setAttribute(
          'data-theme',
          readTheme() === 'dark' ? 'light' : 'dark',
        );
        break;
    }
    onClose();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSel((s) => Math.min(s + 1, results.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSel((s) => Math.max(s - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (active !== undefined) run(active);
        break;
      default:
        break;
    }
  };

  const optionId = (it: Item) => `${listId}-${it.id}`;

  return (
    <dialog ref={dialogRef} className="lab-cmd" aria-label="Search the lab">
      <div className="lab-cmd__input">
        <Icon name="search" size={18} />
        <input
          ref={inputRef}
          role="combobox"
          aria-label="Search the lab"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          {...(active === undefined ? {} : { 'aria-activedescendant': optionId(active) })}
          placeholder="search notes, experiments, builds…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSel(0);
          }}
          onKeyDown={onKeyDown}
        />
        <Kbd>Esc</Kbd>
      </div>
      <div className="lab-cmd__results" role="listbox" id={listId} aria-label="Results">
        {results.length === 0 && (
          <div className="lab-cmd__empty" role="presentation">
            nothing matches “{query}” · full-text search lands with the backend
          </div>
        )}
        {GROUPS.map((g) => {
          const items = results.filter((it) => it.group === g);
          if (items.length === 0) return null;
          const headId = `${listId}-${g}`;
          return (
            <div role="group" aria-labelledby={headId} key={g}>
              <div className="lab-cmd__group" id={headId} role="presentation">
                {GROUP_LABEL[g]}
              </div>
              {items.map((it) => {
                const isActive = it === active;
                return (
                  <div
                    key={it.id}
                    id={optionId(it)}
                    role="option"
                    aria-selected={isActive}
                    tabIndex={-1}
                    className={cx('lab-cmd__item', isActive && 'lab-cmd__item--active')}
                    onMouseEnter={() => {
                      setSel(results.indexOf(it));
                    }}
                    onClick={() => {
                      run(it);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') run(it);
                    }}
                  >
                    <Icon name={it.icon} size={16} />
                    <span className="lab-cmd__item-t">{it.title}</span>
                    <span className="lab-cmd__item-m">{it.meta}</span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      <div className="lab-cmd__foot">
        <span>
          <Kbd keys="↑+↓" /> navigate
        </span>
        <span>
          <Kbd>↵</Kbd> open
        </span>
        <span className="lab-cmd__foot-by">
          {results.length} of {ITEMS.length}
        </span>
      </div>
    </dialog>
  );
}
