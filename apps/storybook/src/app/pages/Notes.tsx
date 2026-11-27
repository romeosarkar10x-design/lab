import { Badge, Breadcrumb, Button, SearchBar, Tag } from '@romeosarkar10x-lab/ui';
import { useState } from 'react';

import { Link } from '../context.tsx';
import { EXPERIMENTS, POSTS, TAGS, fmtDate, fmtMonth, type PostMeta } from '../data/content.ts';
import { toHref } from '../router.ts';
import { ExperimentCard } from './cards.tsx';

const matches = (p: PostMeta, words: readonly string[]) => {
  const hay = [p.title, p.excerpt, ...p.tags].join(' ').toLowerCase();
  return words.every((w) => hay.includes(w));
};

/** Group consecutive posts by month, keeping the (newest-first) order. */
const byMonth = (posts: readonly PostMeta[]) => {
  const groups: { month: string; posts: PostMeta[] }[] = [];
  for (const p of posts) {
    const month = fmtMonth(p.date);
    const last = groups.at(-1);
    if (last?.month === month) last.posts.push(p);
    else groups.push({ month, posts: [p] });
  }
  return groups;
};

export function NotesPage({ tag }: { readonly tag?: string | undefined }) {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const posts = POSTS.filter(
    (p) => (tag === undefined || p.tags.includes(tag)) && matches(p, words),
  );
  const related = tag === undefined ? [] : EXPERIMENTS.filter((x) => x.tags.includes(tag));

  return (
    <div className="lab-page">
      <Breadcrumb
        items={[
          { label: 'lab', href: toHref({ page: 'home' }), icon: 'terminal' },
          ...(tag === undefined
            ? [{ label: 'field notes' }]
            : [{ label: 'field notes', href: toHref({ page: 'notes' }) }, { label: `#${tag}` }]),
        ]}
      />
      <header className="lab-page__head">
        <span className="mono-label">{tag === undefined ? 'archive' : 'tag'}</span>
        <h1 className="lab-page__title">{tag === undefined ? 'field notes' : `#${tag}`}</h1>
        <p className="lab-page__sub">
          {tag === undefined
            ? 'everything i wrote down, newest first. search filters titles, excerpts and tags.'
            : `${String(posts.length)} notes and ${String(related.length)} experiments tagged ${tag}.`}
        </p>
      </header>

      <div className="lab-filter">
        <SearchBar
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
          inputLabel="Filter notes"
          placeholder="filter notes…"
          shortcut=""
        />
        <div className="lab-filter__tags" role="group" aria-label="Filter by tag">
          {TAGS.map(({ tag: t, count }) => (
            <Tag
              key={t}
              size="sm"
              count={count}
              active={t === tag}
              href={toHref(t === tag ? { page: 'notes' } : { page: 'notes', tag: t })}
              {...(t === tag ? { 'aria-current': 'page' } : {})}
            >
              {t}
            </Tag>
          ))}
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="lab-empty">
          <p>
            no notes match <code>{query === '' ? `#${tag ?? ''}` : query}</code>.
          </p>
          <Button
            size="sm"
            variant="secondary"
            leadingIcon="x"
            onClick={() => {
              setQuery('');
            }}
          >
            clear search
          </Button>
        </div>
      ) : (
        byMonth(posts).map((g) => (
          <section className="lab-archive" key={g.month} aria-label={g.month}>
            <h2 className="lab-archive__month">{g.month}</h2>
            <ul className="lab-archive__list">
              {g.posts.map((p) => (
                <li key={p.slug} className="lab-archive__row">
                  <time dateTime={p.date}>{fmtDate(p.date)}</time>
                  <div className="lab-archive__main">
                    <Link className="lab-archive__title" to={{ page: 'post', slug: p.slug }}>
                      {p.title}
                    </Link>
                    <p>{p.excerpt}</p>
                  </div>
                  <div className="lab-archive__meta">
                    {p.status !== undefined && (
                      <Badge variant={p.status.variant}>{p.status.label}</Badge>
                    )}
                    <span>{p.kind}</span>
                    <span>{p.read} min</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      {related.length > 0 && (
        <section className="lab-sec lab-sec--flush" aria-labelledby="lab-tag-exp-h">
          <div className="lab-sec__head">
            <h2 className="lab-sec__title" id="lab-tag-exp-h">
              also in the lab
            </h2>
          </div>
          <div className="lab-xgrid">
            {related.map((x) => (
              <ExperimentCard key={x.slug} exp={x} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
