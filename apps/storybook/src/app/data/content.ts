/**
 * Mock content for the demo app. Every collection is keyed by a literal slug union and typed as a
 * `Record<Slug, …>`, so adding a slug without content (or content without a slug) fails `tsc`.
 */
import type { BadgeVariant, BuildStatus, IconName } from '@romeosarkar10x-lab/ui';

/* ------------------------------------------------------------------ notes (blog posts) */

export const POST_SLUGS = ['rope', 'webgpu', 'planner', 'raster', 'lsp', 'wasm'] as const;
export type PostSlug = (typeof POST_SLUGS)[number];

export type PostKind = 'deep dive' | 'field note' | 'til';

export interface PostMeta {
  readonly slug: PostSlug;
  readonly title: string;
  /** ISO date, `YYYY-MM-DD`. */
  readonly date: `${number}-${number}-${number}`;
  readonly read: number;
  readonly kind: PostKind;
  readonly rev: number;
  readonly tags: readonly [string, ...string[]];
  readonly excerpt: string;
  readonly status?: { readonly label: string; readonly variant: BadgeVariant } | undefined;
}

const POST_META = {
  rope: {
    slug: 'rope',
    title: 'a rope from scratch',
    date: '2026-05-28',
    read: 7,
    kind: 'deep dive',
    rev: 14,
    tags: ['rust', 'editors', 'systems'],
    status: { label: 'new', variant: 'accent' },
    excerpt:
      'building the data structure every text editor secretly runs on — and the two unicode bugs that ate an evening each.',
  },
  webgpu: {
    slug: 'webgpu',
    title: 'a thousand particles in webgpu',
    date: '2026-04-14',
    read: 9,
    kind: 'field note',
    rev: 6,
    tags: ['webgpu', 'graphics'],
    excerpt:
      'a compute-shader particle system that stays at 120fps. notes on storage buffers, workgroups, and why my first version melted.',
  },
  planner: {
    slug: 'planner',
    title: 'a tiny SQL query planner',
    date: '2026-03-30',
    read: 11,
    kind: 'deep dive',
    rev: 9,
    tags: ['databases', 'compilers'],
    excerpt:
      'from parse tree to physical plan in ~800 lines. cost models, join ordering, and the moment it beat my hand-written loop.',
  },
  raster: {
    slug: 'raster',
    title: 'a software rasterizer, no gpu',
    date: '2026-03-02',
    read: 8,
    kind: 'field note',
    rev: 4,
    tags: ['graphics', 'c'],
    excerpt:
      'triangles, barycentric coordinates, and a depth buffer — drawing a spinning model with nothing but a pixel array.',
  },
  lsp: {
    slug: 'lsp',
    title: 'a language server in a weekend',
    date: '2026-02-11',
    read: 6,
    kind: 'til',
    rev: 3,
    tags: ['tooling', 'rust'],
    status: { label: 'updated', variant: 'info' },
    excerpt:
      'just enough of the LSP spec to get hovers and go-to-definition working in vscode for a toy language.',
  },
  wasm: {
    slug: 'wasm',
    title: 'shipping rust to the browser',
    date: '2026-01-22',
    read: 5,
    kind: 'field note',
    rev: 5,
    tags: ['rust', 'wasm', 'perf'],
    excerpt:
      'wasm-bindgen, the size budget, and getting a 1.2MB binary down to 90KB without losing my mind.',
  },
} as const satisfies { readonly [S in PostSlug]: PostMeta & { readonly slug: S } };

export const POSTS: readonly PostMeta[] = POST_SLUGS.map((s) => POST_META[s]);
export const post = (slug: PostSlug): PostMeta => POST_META[slug];

/* ------------------------------------------------------------------ experiments (lab) */

export const EXPERIMENT_SLUGS = [
  'leaf-size',
  'particles',
  'probing',
  'join-order',
  'live-diff',
] as const;
export type ExperimentSlug = (typeof EXPERIMENT_SLUGS)[number];

export type ExperimentStatus = 'running' | 'concluded' | 'abandoned';
export const STATUS_BADGE = {
  running: 'accent',
  concluded: 'success',
  abandoned: 'default',
} as const satisfies Record<ExperimentStatus, BadgeVariant>;

export interface ExperimentMeta {
  readonly slug: ExperimentSlug;
  readonly title: string;
  readonly icon: IconName;
  readonly status: ExperimentStatus;
  readonly started: `${number}-${number}-${number}`;
  /** The question the experiment tries to answer. */
  readonly question: string;
  readonly tags: readonly [string, ...string[]];
  readonly related?: PostSlug | undefined;
}

const EXPERIMENT_META = {
  'leaf-size': {
    slug: 'leaf-size',
    title: 'how big should a rope leaf be?',
    icon: 'adjustments',
    status: 'concluded',
    started: '2026-05-20',
    question: 'is there a leaf size where the tree stays shallow and edits stay cheap?',
    tags: ['editors', 'systems'],
    related: 'rope',
  },
  particles: {
    slug: 'particles',
    title: 'particles on a 2d canvas',
    icon: 'zap',
    status: 'running',
    started: '2026-04-02',
    question: 'how many particles does a plain canvas loop handle before i need the gpu?',
    tags: ['graphics', 'perf'],
    related: 'webgpu',
  },
  probing: {
    slug: 'probing',
    title: 'open addressing under load',
    icon: 'chart-bar',
    status: 'concluded',
    started: '2026-03-11',
    question: 'how fast do probe counts blow up as a hash table fills, per probing strategy?',
    tags: ['systems', 'databases'],
  },
  'join-order': {
    slug: 'join-order',
    title: 'join order, by hand',
    icon: 'sitemap',
    status: 'running',
    started: '2026-03-18',
    question: 'how much does join order change the cost of the same three-table query?',
    tags: ['databases', 'compilers'],
    related: 'planner',
  },
  'live-diff': {
    slug: 'live-diff',
    title: 'a line diff you can type into',
    icon: 'git-diff',
    status: 'abandoned',
    started: '2026-02-01',
    question: 'is an LCS line diff fast enough to run on every keystroke?',
    tags: ['tooling', 'editors'],
  },
} as const satisfies { readonly [S in ExperimentSlug]: ExperimentMeta & { readonly slug: S } };

export const EXPERIMENTS: readonly ExperimentMeta[] = EXPERIMENT_SLUGS.map(
  (s) => EXPERIMENT_META[s],
);
export const experiment = (slug: ExperimentSlug): ExperimentMeta => EXPERIMENT_META[slug];

/* ------------------------------------------------------------------ builds (projects) */

export const BUILD_SLUGS = ['pidgin', 'raster-rs', 'flick', 'ropey-notes'] as const;
export type BuildSlug = (typeof BUILD_SLUGS)[number];

export interface BuildMeta {
  readonly slug: BuildSlug;
  readonly title: string;
  readonly desc: string;
  readonly lang: 'Rust' | 'C' | 'TypeScript';
  readonly stars: number;
  readonly version: `v${number}.${number}.${number}`;
  readonly sha: string;
  readonly status: BuildStatus;
  readonly wip?: true | undefined;
  readonly related: readonly PostSlug[];
  /** Stars per month, oldest first. */
  readonly history: readonly number[];
}

export const LANG_COLOR = {
  Rust: 'var(--amber-500)',
  C: 'var(--stone-500)',
  TypeScript: 'var(--azure-500)',
} as const satisfies Record<BuildMeta['lang'], string>;

const BUILD_META = {
  pidgin: {
    slug: 'pidgin',
    title: 'pidgin',
    desc: 'a toy relational db with a real query planner.',
    lang: 'Rust',
    stars: 412,
    version: 'v0.4.0',
    sha: '9c1e07b',
    status: 'building',
    wip: true,
    related: ['planner'],
    history: [12, 30, 61, 140, 228, 301, 356, 412],
  },
  'raster-rs': {
    slug: 'raster-rs',
    title: 'raster',
    desc: 'cpu triangle rasterizer in ~600 loc.',
    lang: 'C',
    stars: 188,
    version: 'v1.0.2',
    sha: '3f8a210',
    status: 'ok',
    related: ['raster'],
    history: [40, 88, 121, 150, 163, 171, 180, 188],
  },
  flick: {
    slug: 'flick',
    title: 'flick',
    desc: 'frame-accurate gif & video scrubber.',
    lang: 'TypeScript',
    stars: 96,
    version: 'v0.9.1',
    sha: 'b77d2c4',
    status: 'failed',
    related: [],
    history: [4, 9, 20, 41, 60, 72, 90, 96],
  },
  'ropey-notes': {
    slug: 'ropey-notes',
    title: 'ropey-notes',
    desc: 'the editor experiments from these notes.',
    lang: 'Rust',
    stars: 233,
    version: 'v0.3.0',
    sha: '4a9f2c1',
    status: 'ok',
    related: ['rope', 'lsp'],
    history: [0, 0, 18, 55, 96, 150, 201, 233],
  },
} as const satisfies { readonly [S in BuildSlug]: BuildMeta & { readonly slug: S } };

export const BUILDS: readonly BuildMeta[] = BUILD_SLUGS.map((s) => BUILD_META[s]);
export const build = (slug: BuildSlug): BuildMeta => BUILD_META[slug];

/* ------------------------------------------------------------------ tags */

export interface TagCount {
  readonly tag: string;
  readonly count: number;
}

/** Every tag across notes + experiments, most used first. */
export const TAGS: readonly TagCount[] = (() => {
  const counts = new Map<string, number>();
  for (const t of [...POSTS, ...EXPERIMENTS].flatMap((x) => x.tags)) {
    counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => (b.count === a.count ? a.tag.localeCompare(b.tag) : b.count - a.count));
})();

/* ------------------------------------------------------------------ helpers */

const DATE_FMT = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});
const MONTH_FMT = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const fmtDate = (iso: string): string => DATE_FMT.format(new Date(`${iso}T00:00:00Z`));
export const fmtMonth = (iso: string): string =>
  MONTH_FMT.format(new Date(`${iso}T00:00:00Z`)).toLowerCase();
