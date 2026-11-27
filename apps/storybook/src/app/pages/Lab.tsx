import { Badge, Breadcrumb, Callout, Tag, TaskList } from '@romeosarkar10x-lab/ui';
import { useState } from 'react';

import { Link } from '../context.tsx';
import {
  EXPERIMENTS,
  STATUS_BADGE,
  experiment as experimentMeta,
  fmtDate,
  post,
  type ExperimentSlug,
  type ExperimentStatus,
} from '../data/content.ts';
import { EXPERIMENT_CONTENT } from '../experiments/index.ts';
import { toHref } from '../router.ts';
import { ExperimentCard } from './cards.tsx';

type Filter = 'all' | ExperimentStatus;
const FILTERS = ['all', 'running', 'concluded', 'abandoned'] as const satisfies readonly Filter[];

export function LabPage() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = EXPERIMENTS.filter((x) => filter === 'all' || x.status === filter);
  const count = (f: Filter) => EXPERIMENTS.filter((x) => f === 'all' || x.status === f).length;

  return (
    <div className="lab-page">
      <Breadcrumb
        items={[
          { label: 'lab', href: toHref({ page: 'home' }), icon: 'terminal' },
          { label: 'experiments' },
        ]}
      />
      <header className="lab-page__head">
        <span className="mono-label">the lab</span>
        <h1 className="lab-page__title">experiments that might not work</h1>
        <p className="lab-page__sub">
          each one starts with a question and a rig you can poke at. some answer it, some get
          abandoned — both are written down.
        </p>
      </header>
      <div className="lab-filter">
        <div className="lab-filter__tags" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <Tag
              key={f}
              as="button"
              type="button"
              size="sm"
              count={count(f)}
              active={filter === f}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
              }}
            >
              {f}
            </Tag>
          ))}
        </div>
      </div>
      <div className="lab-xgrid lab-xgrid--wide">
        {shown.map((x) => (
          <ExperimentCard key={x.slug} exp={x} level={2} />
        ))}
      </div>
    </div>
  );
}

export function ExperimentPage({ slug }: { readonly slug: ExperimentSlug }) {
  const meta = experimentMeta(slug);
  const { Rig, Findings, log } = EXPERIMENT_CONTENT[slug];
  const idx = EXPERIMENTS.findIndex((x) => x.slug === slug);
  const next = EXPERIMENTS[(idx + 1) % EXPERIMENTS.length];

  return (
    <div className="lab-page lab-page--wide">
      <Breadcrumb
        items={[
          { label: 'lab', href: toHref({ page: 'home' }), icon: 'terminal' },
          { label: 'experiments', href: toHref({ page: 'lab' }) },
          { label: meta.title },
        ]}
      />
      <header className="lab-page__head">
        <div className="lab-post__meta">
          <Badge variant={STATUS_BADGE[meta.status]} dot={meta.status === 'running'}>
            {meta.status}
          </Badge>
          <span>
            started <time dateTime={meta.started}>{fmtDate(meta.started)}</time>
          </span>
          {meta.related !== undefined && (
            <>
              <span className="lab-dot">·</span>
              <span>
                written up in{' '}
                <Link to={{ page: 'post', slug: meta.related }}>{post(meta.related).title}</Link>
              </span>
            </>
          )}
        </div>
        <h1 className="lab-page__title">{meta.title}</h1>
        <Callout variant="note" title="question">
          {meta.question}
        </Callout>
      </header>
      <div className="lab-exp">
        <section className="lab-exp__rig" aria-label="Experiment rig">
          <Rig />
        </section>
        <div className="lab-exp__cols">
          <section className="prose lab-prose" aria-labelledby="lab-findings-h">
            <h2 id="lab-findings-h">findings</h2>
            <Findings />
          </section>
          <div className="lab-exp__log">
            <TaskList title="lab log" items={log} readOnly />
            <div className="lab-exp__tags">
              {meta.tags.map((t) => (
                <Tag key={t} size="sm" href={toHref({ page: 'notes', tag: t })}>
                  {t}
                </Tag>
              ))}
            </div>
            {next !== undefined && next.slug !== slug && (
              <Link className="lab-exp__next" to={{ page: 'experiment', slug: next.slug }}>
                <span className="mono-label">next experiment</span>
                {next.title}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
