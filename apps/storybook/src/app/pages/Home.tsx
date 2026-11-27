import { Button, Icon, TerminalReplay } from '@romeosarkar10x-lab/ui';

import { Link, useApp } from '../context.tsx';
import { BUILDS, EXPERIMENTS, POSTS } from '../data/content.ts';
import { BuildCard, ExperimentCard, PostCard } from './cards.tsx';

export function HomePage() {
  const { navigate } = useApp();
  const latest = POSTS[0];
  const running = EXPERIMENTS.filter((x) => x.status === 'running');

  return (
    <div className="lab-home">
      <section className="lab-hero grid-texture" aria-labelledby="lab-hero-h">
        <div className="lab-hero__in">
          <span className="mono-label lab-hero__kicker">romeosarkar10x-lab // est. 2023</span>
          <h1 className="lab-hero__title" id="lab-hero-h">
            a lab notebook for
            <br />
            things i build &amp; break.
          </h1>
          <p className="lab-hero__sub">
            short writeups of experiments, dead ends, and the occasional thing that actually worked.
            mostly systems, graphics, and developer tools.
          </p>
          <div className="lab-hero__cta">
            {latest !== undefined && (
              <Button
                variant="primary"
                hard
                trailingIcon="arrow-right"
                onClick={() => {
                  navigate({ page: 'post', slug: latest.slug });
                }}
              >
                read the latest
              </Button>
            )}
            <Button
              variant="secondary"
              leadingIcon="zap"
              onClick={() => {
                navigate({ page: 'lab' });
              }}
            >
              open the lab
            </Button>
          </div>
        </div>
        <div className="lab-hero__term">
          <TerminalReplay
            title="~/lab — zsh"
            height={150}
            steps={[
              { cmd: 'git log --oneline -3' },
              { out: '4a9f2c1 rope: split on grapheme boundaries', delay: 300 },
              { out: '9c1e07b pidgin: stop pruning cross products', delay: 200 },
              { out: 'b77d2c4 flick: frame-accurate seek (wip)', delay: 200 },
              { cmd: 'ls experiments/ | wc -l' },
              { out: String(EXPERIMENTS.length), tone: 'ok' },
            ]}
          />
        </div>
      </section>

      <section className="lab-sec" aria-labelledby="lab-notes-h">
        <div className="lab-sec__head">
          <h2 className="lab-sec__title" id="lab-notes-h">
            field notes
          </h2>
          <Link className="lab-sec__all" to={{ page: 'notes' }}>
            all {POSTS.length} notes <Icon name="arrow-right" size={14} />
          </Link>
        </div>
        <div className="lab-notes">
          {POSTS.slice(0, 4).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      <section className="lab-sec" aria-labelledby="lab-bench-h">
        <div className="lab-sec__head">
          <h2 className="lab-sec__title" id="lab-bench-h">
            on the bench
          </h2>
          <Link className="lab-sec__all" to={{ page: 'lab' }}>
            {running.length} running · all {EXPERIMENTS.length} experiments{' '}
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
        <div className="lab-xgrid">
          {EXPERIMENTS.slice(0, 3).map((x) => (
            <ExperimentCard key={x.slug} exp={x} />
          ))}
        </div>
      </section>

      <section className="lab-sec" aria-labelledby="lab-builds-h">
        <div className="lab-sec__head">
          <h2 className="lab-sec__title" id="lab-builds-h">
            builds
          </h2>
          <span className="mono-label">open source · mit</span>
        </div>
        <div className="lab-builds">
          {BUILDS.map((b) => (
            <BuildCard key={b.slug} build={b} />
          ))}
        </div>
      </section>
    </div>
  );
}
