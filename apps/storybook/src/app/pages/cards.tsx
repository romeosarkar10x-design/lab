/** Cards for notes, experiments and builds. The title link stretches over the whole card. */
import { Badge, Icon, Tag } from '@romeosarkar10x-lab/ui';

import { Link } from '../context.tsx';
import {
  LANG_COLOR,
  STATUS_BADGE,
  fmtDate,
  type BuildMeta,
  type ExperimentMeta,
  type PostMeta,
} from '../data/content.ts';
import { toHref } from '../router.ts';

export function PostCard({ post }: { readonly post: PostMeta }) {
  return (
    <article className="lab-pc">
      <div className="lab-pc__meta">
        {post.status !== undefined && (
          <Badge variant={post.status.variant} dot>
            {post.status.label}
          </Badge>
        )}
        <time className="lab-pc__date" dateTime={post.date}>
          {fmtDate(post.date)}
        </time>
        <span className="lab-dot">·</span>
        <span>{post.read} min read</span>
      </div>
      <h3 className="lab-pc__title">
        <Link className="lab-stretch" to={{ page: 'post', slug: post.slug }}>
          {post.title}
        </Link>
      </h3>
      <p className="lab-pc__excerpt">{post.excerpt}</p>
      <div className="lab-pc__tags">
        {post.tags.map((t) => (
          <Tag key={t} as="span" size="sm">
            {t}
          </Tag>
        ))}
        <span className="lab-pc__more" aria-hidden="true">
          read note <Icon name="arrow-right" size={14} />
        </span>
      </div>
    </article>
  );
}

export function ExperimentCard({
  exp,
  level = 3,
}: {
  readonly exp: ExperimentMeta;
  readonly level?: 2 | 3;
}) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <article className="lab-xc">
      <div className="lab-xc__top">
        <span className="lab-xc__ico">
          <Icon name={exp.icon} size={16} />
        </span>
        <Badge variant={STATUS_BADGE[exp.status]} dot={exp.status === 'running'}>
          {exp.status}
        </Badge>
        <time className="lab-xc__date" dateTime={exp.started}>
          {fmtDate(exp.started)}
        </time>
      </div>
      <H className="lab-xc__title">
        <Link className="lab-stretch" to={{ page: 'experiment', slug: exp.slug }}>
          {exp.title}
        </Link>
      </H>
      <p className="lab-xc__q">{exp.question}</p>
      <div className="lab-pc__tags">
        {exp.tags.map((t) => (
          <Tag key={t} as="span" size="sm">
            {t}
          </Tag>
        ))}
      </div>
    </article>
  );
}

export function BuildCard({
  build,
  level = 3,
}: {
  readonly build: BuildMeta;
  readonly level?: 2 | 3;
}) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <article className="lab-bc">
      <div className="lab-bc__top">
        <span className="lab-bc__ico">
          <Icon name="folder" size={16} />
        </span>
        <H className="lab-bc__name">
          <a className="lab-stretch" href={toHref({ page: 'build', slug: build.slug })}>
            {build.title}
          </a>
        </H>
        {build.wip === true && <Badge variant="warning">wip</Badge>}
      </div>
      <p className="lab-bc__desc">{build.desc}</p>
      <div className="lab-bc__foot">
        <span className="lab-bc__lang">
          <span className="lab-bc__lang-dot" style={{ background: LANG_COLOR[build.lang] }} />
          {build.lang}
        </span>
        <span className="lab-bc__stars">
          <Icon name="star" size={13} />
          {build.stars}
        </span>
        <span>{build.version}</span>
      </div>
    </article>
  );
}
