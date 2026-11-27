import { cx, Icon, SidebarNav, Tag, TreeNav, type TreeNode } from '@romeosarkar10x-lab/ui';

import { BUILDS, EXPERIMENTS, POSTS, TAGS, experiment, post } from '../data/content.ts';
import { toHref, type Route } from '../router.ts';

/** Tree leaves use their href as id, so the active node is simply `toHref(route)`. */
const leaf = (to: Route, label: string, icon: TreeNode['icon']): TreeNode => ({
  id: toHref(to),
  href: toHref(to),
  label,
  icon,
});
const note = (slug: Parameters<typeof post>[0], label?: string) =>
  leaf({ page: 'post', slug }, label ?? post(slug).title, 'file-text');
const exp = (slug: Parameters<typeof experiment>[0], label?: string) =>
  leaf({ page: 'experiment', slug }, label ?? experiment(slug).title, 'zap');

/** Notes + experiments share one topic tree; depth > 3 collapses into a count. */
const TOPICS: readonly TreeNode[] = [
  {
    id: 't-systems',
    label: 'systems',
    defaultOpen: true,
    children: [
      note('rope'),
      exp('leaf-size', 'rope leaf sizes'),
      exp('probing'),
      {
        id: 't-mem',
        label: 'memory & allocators',
        children: [
          {
            id: 't-arenas',
            label: 'arena allocators',
            href: toHref({ page: 'notes', tag: 'systems' }),
            children: [
              { id: 't-bump', label: 'bump pointers' },
              { id: 't-reset', label: 'reset & scopes' },
            ],
          },
          {
            id: 't-slabs',
            label: 'slab allocators',
            href: toHref({ page: 'notes', tag: 'systems' }),
          },
        ],
      },
    ],
  },
  {
    id: 't-graphics',
    label: 'graphics',
    children: [
      note('webgpu', 'a thousand particles'),
      exp('particles'),
      note('raster', 'a software rasterizer'),
    ],
  },
  {
    id: 't-data',
    label: 'databases & compilers',
    children: [note('planner'), exp('join-order')],
  },
  {
    id: 't-tooling',
    label: 'tooling',
    children: [note('lsp', 'a language server'), note('wasm'), exp('live-diff')],
  },
];

const PROJECTS: readonly TreeNode[] = BUILDS.map((b) => ({
  id: `p-${b.slug}`,
  label: b.title,
  icon: 'folder',
  meta: b.wip === true ? 'WIP' : undefined,
  children: [
    leaf({ page: 'build', slug: b.slug }, 'readme', 'book-open'),
    ...b.related.map((slug) => note(slug)),
  ],
}));

const activeOf = (r: Route): string => {
  switch (r.page) {
    case 'post':
    case 'experiment':
    case 'build':
      return toHref(r);
    case 'home':
    case 'notes':
    case 'lab':
    case 'builds':
    case 'about':
    case 'not-found':
      return '';
  }
};

const sectionOf = (r: Route): Route['page'] => {
  switch (r.page) {
    case 'post':
      return 'notes';
    case 'experiment':
      return 'lab';
    case 'build':
      return 'builds';
    case 'home':
    case 'notes':
    case 'lab':
    case 'builds':
    case 'about':
    case 'not-found':
      return r.page;
  }
};

export interface SidebarProps {
  readonly route: Route;
  readonly open: boolean;
}

export function Sidebar({ route, open }: SidebarProps) {
  const section = sectionOf(route);
  const activeTag = route.page === 'notes' ? route.tag : undefined;
  const item = (page: 'home' | 'notes' | 'lab' | 'builds' | 'about') => ({
    href: toHref({ page }),
    active: section === page,
  });

  return (
    <aside
      id="lab-left"
      className={cx('lab-left', open && 'lab-left--open')}
      aria-label="Site navigation"
    >
      <div className="lab-left__scroll">
        <SidebarNav
          aria-label="Sections"
          sections={[
            {
              items: [
                { label: 'home', icon: 'terminal', ...item('home') },
                {
                  label: 'field notes',
                  icon: 'book-open',
                  meta: String(POSTS.length),
                  ...item('notes'),
                },
                { label: 'the lab', icon: 'zap', meta: String(EXPERIMENTS.length), ...item('lab') },
                { label: 'builds', icon: 'folder', meta: String(BUILDS.length), ...item('builds') },
                { label: 'about', icon: 'info', ...item('about') },
              ],
            },
          ]}
        />
        <div className="lab-left__group">
          <div className="lab-left__group-h" id="lab-topics-h">
            <Icon name="hash" size={12} />
            Topics
          </div>
          <TreeNav
            aria-labelledby="lab-topics-h"
            items={TOPICS}
            maxDepth={3}
            activeId={activeOf(route)}
          />
        </div>
        <div className="lab-left__group">
          <div className="lab-left__group-h" id="lab-projects-h">
            <Icon name="folder" size={12} />
            Projects
          </div>
          <TreeNav
            aria-labelledby="lab-projects-h"
            items={PROJECTS}
            maxDepth={3}
            activeId={activeOf(route)}
          />
        </div>
        <div className="lab-left__tags">
          <div className="lab-left__tags-h">Tags</div>
          <div className="lab-left__tags-row">
            {TAGS.slice(0, 8).map(({ tag, count }) => (
              <Tag
                key={tag}
                size="sm"
                count={count}
                active={activeTag === tag}
                href={toHref({ page: 'notes', tag })}
              >
                {tag}
              </Tag>
            ))}
          </div>
        </div>
      </div>
      <div className="lab-left__foot">
        <a href="#/feed.xml" className="lab-left__foot-link">
          <Icon name="rss" size={14} />
          feed
        </a>
        <a
          href="https://github.com/romeosarkar10x"
          className="lab-left__foot-link"
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="github" size={14} />
          github
        </a>
      </div>
    </aside>
  );
}
