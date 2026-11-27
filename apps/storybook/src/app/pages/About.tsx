import {
  Avatar,
  Blockquote,
  Breadcrumb,
  Button,
  Checkbox,
  ContentTable,
  Input,
  Kbd,
  Logo,
  TaskList,
  TerminalReplay,
} from '@romeosarkar10x-lab/ui';
import { useState, type SyntheticEvent } from 'react';
import { z } from 'zod';

import { Link, useApp } from '../context.tsx';
import { toHref } from '../router.ts';

const subscribeSchema = z.object({
  email: z.email({ error: 'that doesn’t look like an email address' }),
  digest: z.boolean(),
});

export function AboutPage() {
  const { toast } = useApp();
  const [email, setEmail] = useState('');
  const [digest, setDigest] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault();
    const parsed = subscribeSchema.safeParse({ email, digest });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'invalid input');
      return;
    }
    setError(null);
    setEmail('');
    toast({
      icon: 'rss',
      message: `subscribed ${parsed.data.email}`,
      detail: parsed.data.digest ? 'monthly digest' : 'every post',
    });
  };

  return (
    <div className="lab-page">
      <Breadcrumb
        items={[
          { label: 'lab', href: toHref({ page: 'home' }), icon: 'terminal' },
          { label: 'about' },
        ]}
      />
      <header className="lab-about__head">
        <Avatar name="Romeo Sarkar" size={72} ring />
        <div>
          <span className="mono-label">about</span>
          <h1 className="lab-page__title">hi, i&apos;m romeo.</h1>
          <p className="lab-page__sub">
            i build things to understand them, then write down what broke. this site is the
            notebook.
          </p>
        </div>
      </header>

      <div className="prose lab-prose">
        <p>
          most notes start as an <Link to={{ page: 'lab' }}>experiment</Link>: a question, a rig,
          and a lot of wrong guesses. the ones that survive become{' '}
          <Link to={{ page: 'builds' }}>builds</Link>. everything is mit-licensed and the source of
          this site lives next to the design system it&apos;s built with.
        </p>
        <Blockquote cite="me, every few months">
          the fastest way to learn a data structure is to ship a bug in it.
        </Blockquote>

        <h2 id="now">now</h2>
        <TaskList
          readOnly
          items={[
            { id: 'n1', label: 'writing part 2 of the rope series', meta: 'piece tables' },
            { id: 'n2', label: 'bushy join trees in pidgin', meta: 'DPccp' },
            { id: 'n3', label: 'moving this site to astro', done: true, meta: 'v2.0' },
          ]}
        />

        <h2 id="uses">uses</h2>
        <ContentTable
          columns={['what', 'with']}
          rows={[
            ['editor', 'helix, then vscode when i give up'],
            ['languages', 'rust, typescript, c when nobody is looking'],
            ['site', 'astro · cloudflare pages · this design system'],
            ['fonts', 'space grotesk · ibm plex sans · jetbrains mono'],
          ]}
        />

        <h2 id="keys">keyboard</h2>
        <ContentTable
          columns={['keys', 'does']}
          rows={[
            [<Kbd key="k" keys="Cmd+K" />, 'open the command palette'],
            [<Kbd key="s">/</Kbd>, 'open the palette from anywhere'],
            [<Kbd key="a" keys="↑+↓" />, 'move through results'],
            [<Kbd key="e">Esc</Kbd>, 'close the palette or a menu'],
          ]}
        />

        <h2 id="colophon">colophon</h2>
        <TerminalReplay
          title="~/lab — zsh"
          height={130}
          steps={[
            { cmd: 'pnpm build' },
            { out: '▶ astro build · 42 pages', tone: 'dim', delay: 500 },
            { out: '✓ completed in 3.81s', tone: 'ok' },
            { cmd: 'du -sh dist' },
            { out: '1.9M\tdist', tone: 'ok' },
          ]}
        />
      </div>

      <section className="lab-sub" aria-labelledby="lab-sub-h">
        <Logo size={18} wordmark={false} />
        <h2 id="lab-sub-h">get new notes by email</h2>
        <p>one email per post, or a monthly digest. no tracking pixels.</p>
        <form className="lab-sub__form" onSubmit={onSubmit} noValidate>
          <Input
            label="email"
            type="email"
            leadingIcon="message-square"
            placeholder="you@example.com"
            value={email}
            error={error !== null}
            {...(error === null ? { hint: 'unsubscribe from any email' } : { hint: error })}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <Checkbox
            label="monthly digest instead"
            strike={false}
            checked={digest}
            onChange={setDigest}
          />
          <Button type="submit" variant="primary" hard trailingIcon="arrow-right">
            subscribe
          </Button>
        </form>
      </section>
    </div>
  );
}

export function NotFoundPage({ path }: { readonly path: string }) {
  return (
    <div className="lab-page lab-404">
      <span className="mono-label">error 404</span>
      <h1 className="lab-page__title">nothing at /{path}</h1>
      <TerminalReplay
        title="~/lab — zsh"
        height={110}
        steps={[
          { cmd: `cd /${path}` },
          { out: `cd: no such file or directory: /${path}`, tone: 'err', delay: 300 },
        ]}
      />
      <div className="lab-hero__cta">
        <Button as="a" href={toHref({ page: 'home' })} variant="primary" leadingIcon="arrow-left">
          back home
        </Button>
        <Button as="a" href={toHref({ page: 'notes' })} variant="secondary" leadingIcon="book-open">
          all notes
        </Button>
      </div>
    </div>
  );
}
