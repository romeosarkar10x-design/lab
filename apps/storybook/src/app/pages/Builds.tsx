import {
  Badge,
  Breadcrumb,
  Chart,
  CodeTabs,
  CommitBadge,
  ContentTable,
  Icon,
  SidebarNav,
  TaskList,
  TerminalReplay,
  type CodeTabList,
  type TaskItem,
  type TerminalStep,
} from '@romeosarkar10x-lab/ui';

import { BUILDS, LANG_COLOR, build as buildMeta, post, type BuildSlug } from '../data/content.ts';
import { toHref } from '../router.ts';
import { BuildCard } from './cards.tsx';

const MONTHS = ['apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov'] as const;

export function BuildsPage() {
  return (
    <div className="lab-page">
      <Breadcrumb
        items={[
          { label: 'lab', href: toHref({ page: 'home' }), icon: 'terminal' },
          { label: 'builds' },
        ]}
      />
      <header className="lab-page__head">
        <span className="mono-label">open source · mit</span>
        <h1 className="lab-page__title">builds</h1>
        <p className="lab-page__sub">
          the experiments that grew up into repos. each one has a readme, a roadmap and a ci badge
          that is usually green.
        </p>
      </header>
      <div className="lab-builds">
        {BUILDS.map((b) => (
          <BuildCard key={b.slug} build={b} level={2} />
        ))}
      </div>
      <section className="lab-sec lab-sec--flush" aria-labelledby="lab-stars-h">
        <div className="lab-sec__head">
          <h2 className="lab-sec__title" id="lab-stars-h">
            stars over time
          </h2>
          <span className="mono-label">2026</span>
        </div>
        <Chart
          unit=" ★"
          xLabel="month"
          yLabel="stars"
          height={240}
          series={BUILDS.map((b, i) => ({
            name: b.title,
            ...(i === 0 ? {} : { color: LANG_COLOR[b.lang] }),
            data: b.history.map((y, m) => ({ x: MONTHS[m] ?? String(m), y })),
          }))}
        />
      </section>
    </div>
  );
}

interface Readme {
  readonly usage: CodeTabList;
  readonly install: readonly TerminalStep[];
  readonly roadmap: readonly TaskItem[];
  readonly bench: readonly (readonly [string, string, string])[];
}

const README = {
  pidgin: {
    install: [
      { cmd: 'cargo install pidgin-db' },
      { out: '  Installing pidgin-db v0.4.0', tone: 'dim', delay: 400 },
      { out: '   Compiling pidgin-db v0.4.0', tone: 'dim', delay: 900 },
      { out: '  Installed package `pidgin-db v0.4.0` (executable `pidgin`)', tone: 'ok' },
      { cmd: 'pidgin -c "explain select * from t where id = 1"' },
      { out: 'IndexScan t.id = 1 (cost=1.0 rows=1)', tone: 'ok' },
    ],
    usage: [
      {
        label: 'sql',
        lang: 'sql',
        filename: 'repl',
        code: `create table users (id int primary key, name text);\ninsert into users values (1, 'ada'), (2, 'lin');\nexplain select name from users where id = 2;`,
      },
      {
        label: 'rust',
        lang: 'rust',
        filename: 'main.rs',
        code: `let db = pidgin::open("lab.db")?;\nlet rows = db.query("select name from users where id = ?", [2])?;\nfor row in rows { println!("{}", row.get::<String>("name")?); }`,
      },
    ],
    roadmap: [
      { id: 'r1', label: 'parser + binder', done: true, meta: 'v0.1' },
      { id: 'r2', label: 'C_out cost model', done: true, meta: 'v0.3' },
      { id: 'r3', label: 'bushy join trees (DPccp)', meta: 'v0.5' },
      { id: 'r4', label: 'histograms', meta: 'v0.6' },
      { id: 'r5', label: 'b-tree storage engine', meta: 'later' },
    ],
    bench: [
      ['tpc-h q1', '1.2 s', '0.9 s'],
      ['tpc-h q3', '188 ms', '140 ms'],
      ['tpc-h q6', '95 ms', '61 ms'],
    ],
  },
  'raster-rs': {
    install: [
      { cmd: 'make && ./raster models/bunny.obj' },
      { out: 'cc -O2 -o raster raster.c obj.c -lm', tone: 'dim', delay: 500 },
      { out: 'loaded 69451 triangles', delay: 300 },
      { out: 'frame 1: 31.0 ms  → out/0001.ppm', tone: 'ok' },
    ],
    usage: [
      {
        label: 'c',
        lang: 'c',
        filename: 'example.c',
        code: `raster_t r = raster_new(640, 480);\nraster_draw_mesh(&r, mesh, mvp);\nraster_write_ppm(&r, "out.ppm");`,
      },
    ],
    roadmap: [
      { id: 'r1', label: 'edge-function rasterizer', done: true },
      { id: 'r2', label: 'depth buffer', done: true },
      { id: 'r3', label: 'top-left fill rule', done: true },
      { id: 'r4', label: 'simd inner loop', meta: 'maybe' },
    ],
    bench: [
      ['cube', '0.2 ms', '—'],
      ['suzanne', '1.9 ms', '—'],
      ['bunny', '31.0 ms', '—'],
    ],
  },
  flick: {
    install: [
      { cmd: 'pnpm add @romeo/flick' },
      { out: 'Packages: +1', tone: 'dim', delay: 400 },
      { cmd: 'pnpm test' },
      { out: '✗ seek › lands on frame 48 at 24fps (got 47)', tone: 'err', delay: 600 },
      { out: 'Tests: 1 failed, 63 passed', tone: 'err' },
    ],
    usage: [
      {
        label: 'typescript',
        lang: 'ts',
        filename: 'scrub.ts',
        code: `const player = flick(video, { fps: 24 });\nplayer.seekFrame(48);\nplayer.on('frame', (n) => console.log(n));`,
      },
    ],
    roadmap: [
      { id: 'r1', label: 'gif decoding in a worker', done: true },
      { id: 'r2', label: 'frame-accurate seek', meta: 'ci failing' },
      { id: 'r3', label: 'thumbnail strip' },
    ],
    bench: [
      ['decode 10s gif', '210 ms', '160 ms'],
      ['seek', '4 ms', '3 ms'],
    ],
  },
  'ropey-notes': {
    install: [
      { cmd: 'cargo bench --bench insert' },
      { out: 'insert/rope/8MB   time: [1.07 ms 1.10 ms 1.14 ms]', tone: 'ok', delay: 600 },
      { out: 'insert/rope+cache/8MB   time: [0.39 ms 0.40 ms 0.42 ms]', tone: 'ok' },
    ],
    usage: [
      {
        label: 'rust',
        lang: 'rust',
        filename: 'main.rs',
        code: `let mut r = Rope::from("hello world");\nr.insert(5, ",");\nassert_eq!(r.to_string(), "hello, world");`,
      },
    ],
    roadmap: [
      { id: 'r1', label: 'rope', done: true },
      { id: 'r2', label: 'piece table', meta: 'in progress' },
      { id: 'r3', label: 'gap buffer' },
    ],
    bench: [
      ['insert 8MB', '1.10 ms', '0.40 ms'],
      ['split 8MB', '0.21 ms', '0.20 ms'],
    ],
  },
} as const satisfies Readonly<Record<BuildSlug, Readme>>;

export function BuildPage({ slug }: { readonly slug: BuildSlug }) {
  const meta = buildMeta(slug);
  const readme: Readme = README[slug];

  return (
    <div className="lab-page lab-page--wide">
      <Breadcrumb
        items={[
          { label: 'lab', href: toHref({ page: 'home' }), icon: 'terminal' },
          { label: 'builds', href: toHref({ page: 'builds' }) },
          { label: meta.title },
        ]}
      />
      <header className="lab-page__head">
        <div className="lab-post__meta">
          <CommitBadge
            version={meta.version}
            sha={meta.sha}
            status={meta.status}
            href={`#/builds/${slug}`}
          />
          {meta.wip === true && <Badge variant="warning">wip</Badge>}
          <span className="lab-bc__lang">
            <span className="lab-bc__lang-dot" style={{ background: LANG_COLOR[meta.lang] }} />
            {meta.lang}
          </span>
          <span className="lab-bc__stars">
            <Icon name="star" size={13} />
            {meta.stars}
          </span>
        </div>
        <h1 className="lab-page__title lab-page__title--mono">{meta.title}</h1>
        <p className="lab-page__sub">{meta.desc}</p>
      </header>
      <div className="lab-post__cols">
        <div className="prose lab-prose">
          <h2 id="install">install</h2>
          <TerminalReplay title={`~/${slug}`} steps={readme.install} height={170} />
          <h2 id="usage">usage</h2>
          <CodeTabs tabs={readme.usage} />
          <h2 id="bench">benchmarks</h2>
          <ContentTable
            zebra
            columns={[
              'case',
              { label: 'v-prev', numeric: true },
              { label: meta.version, numeric: true },
            ]}
            rows={readme.bench}
          />
          <h2 id="roadmap">roadmap</h2>
          <TaskList title="roadmap" items={readme.roadmap} readOnly />
        </div>
        <div className="lab-toc">
          <div className="lab-toc__sticky">
            <SidebarNav
              aria-label="Project"
              sections={[
                {
                  label: 'readme',
                  items: [
                    { label: 'install', href: '#install', icon: 'terminal' },
                    { label: 'usage', href: '#usage', icon: 'code' },
                    { label: 'benchmarks', href: '#bench', icon: 'chart-bar' },
                    { label: 'roadmap', href: '#roadmap', icon: 'square-check' },
                  ],
                },
                {
                  label: 'written up in',
                  count: meta.related.length,
                  items: meta.related.map((s) => ({
                    label: post(s).title,
                    href: toHref({ page: 'post', slug: s }),
                    icon: 'file-text' as const,
                  })),
                },
              ]}
            />
            <div className="lab-spark">
              <span className="mono-label">stars · 8 months</span>
              <Chart
                type="bar"
                data={meta.history.slice(-4).map((v, i) => ({
                  label: MONTHS[MONTHS.length - 4 + i] ?? '',
                  v,
                  hl: i === 3,
                }))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
