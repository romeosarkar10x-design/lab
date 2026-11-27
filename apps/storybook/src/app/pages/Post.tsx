import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  CommentThread,
  ContextMenu,
  Icon,
  Pagination,
  TableOfContents,
  Tag,
  copyText,
  type AnchorKind,
  type Comment,
  type CommentAnchor,
  type ContextMenuItem,
} from '@romeosarkar10x-lab/ui';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

import { ARTICLES } from '../articles/index.ts';
import type { BlockKind } from '../articles/kit.tsx';
import { ReadingProgress } from '../chrome/Progress.tsx';
import { useApp } from '../context.tsx';
import { POSTS, fmtDate, post as postMeta, type PostSlug } from '../data/content.ts';
import { toHref } from '../router.ts';

const ANCHOR_KIND = {
  p: 'block',
  code: 'lines',
  callout: 'block',
  figure: 'figure',
  diagram: 'figure',
  table: 'row',
  quote: 'text',
  list: 'block',
  demo: 'block',
} as const satisfies Record<BlockKind, AnchorKind>;

const isBlockKind = (k: string | undefined): k is BlockKind => k !== undefined && k in ANCHOR_KIND;

interface MenuState {
  readonly x: number;
  readonly y: number;
  readonly id: string;
  readonly kind: BlockKind;
  readonly label: string;
  readonly text: string;
  readonly selection: string;
}

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

/** Flash a block so the reader sees where a link or quote points. */
function flash(id: string) {
  const el = document.querySelector<HTMLElement>(`[data-block="${CSS.escape(id)}"]`);
  if (el === null) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  // Remove, then re-add on the next frame so repeated clicks restart the animation.
  el.classList.remove('lab-flash');
  requestAnimationFrame(() => {
    el.classList.add('lab-flash');
    window.setTimeout(() => {
      el.classList.remove('lab-flash');
    }, 1600);
  });
}

export function PostPage({ slug }: { readonly slug: PostSlug }) {
  const { toast, openPalette } = useApp();
  const meta = postMeta(slug);
  const article = ARTICLES[slug];
  const idx = POSTS.findIndex((p) => p.slug === slug);
  const newer = POSTS[idx - 1];
  const older = POSTS[idx + 1];

  const composerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const [comments, setComments] = useState<readonly Comment[]>(article.comments);
  const [quote, setQuote] = useState<CommentAnchor | null>(null);
  const [glow, setGlow] = useState(false);
  const [focusTick, setFocusTick] = useState(0);

  // After "quote in a comment": bring the composer into view and focus it.
  useEffect(() => {
    if (focusTick === 0) return;
    const composer = composerRef.current;
    composer?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    composer?.querySelector('textarea')?.focus({ preventScroll: true });
  }, [focusTick]);
  const [menu, setMenu] = useState<MenuState | null>(null);

  const onContextMenu = (e: MouseEvent<HTMLElement>) => {
    if (e.shiftKey || !(e.target instanceof Element)) return;
    const block = e.target.closest<HTMLElement>('[data-block]');
    if (block === null || !e.currentTarget.contains(block)) return;
    const kind = block.dataset['kind'];
    const id = block.dataset['block'];
    if (!isBlockKind(kind) || id === undefined) return;
    e.preventDefault();
    const text = block.textContent.replace(/\s+/g, ' ').trim();
    setMenu({
      x: e.clientX,
      y: e.clientY,
      id,
      kind,
      label: block.dataset['label'] ?? clip(text, 40),
      text,
      selection: window.getSelection()?.toString().trim() ?? '',
    });
  };

  const linkTo = (id: string) => `${toHref({ page: 'post', slug })}#${id}`;
  const copy = (text: string, what: string) => {
    void copyText(text).match(
      () => {
        toast({ icon: 'link', message: `${what} copied` });
      },
      (err) => {
        toast({
          icon: 'alert-triangle',
          message: `couldn’t copy ${what.toLowerCase()}`,
          detail: err.kind === 'unavailable' ? 'clipboard unavailable here' : 'permission denied',
        });
      },
    );
  };

  const quoteBlock = (m: MenuState) => {
    setQuote({
      kind: ANCHOR_KIND[m.kind],
      label: `${m.label} · in “${meta.title}”`,
      quote: clip(m.selection === '' ? m.text : m.selection, 140),
      hash: `#${m.id}`,
    });
    setFocusTick((t) => t + 1);
    setGlow(true);
    window.setTimeout(() => {
      setGlow(false);
    }, 1600);
  };

  const menuItems = (m: MenuState): readonly ContextMenuItem[] => [
    {
      label: 'copy link to this block',
      icon: 'link',
      onSelect: () => {
        copy(linkTo(m.id), 'Block link');
      },
    },
    {
      label: 'quote in a comment',
      icon: 'quote',
      onSelect: () => {
        quoteBlock(m);
      },
    },
    {
      label: 'copy text',
      icon: 'copy',
      onSelect: () => {
        copy(m.text, 'Text');
      },
    },
    'divider',
    {
      label: m.selection === '' ? 'search the lab' : `search for “${clip(m.selection, 24)}”`,
      icon: 'search',
      shortcut: 'Cmd+K',
      onSelect: () => {
        openPalette(m.selection);
      },
    },
  ];

  const submit = (text: string, q: CommentAnchor | null) => {
    nextId.current += 1;
    setComments((cs) => [
      ...cs,
      {
        id: `new-${String(nextId.current)}`,
        author: 'you',
        time: 'just now',
        body: text === '' ? '↑' : text,
        isNew: true,
        ...(q === null ? {} : { anchor: q }),
      },
    ]);
    setQuote(null);
    toast({ icon: 'message-square', message: 'Comment posted (mock — wires to giscus later)' });
  };

  return (
    <div className="lab-post-wrap">
      <ReadingProgress />
      <Breadcrumb
        items={[
          { label: 'lab', href: toHref({ page: 'home' }), icon: 'terminal' },
          { label: 'field notes', href: toHref({ page: 'notes' }) },
          { label: meta.title },
        ]}
      />
      <header className="lab-post__head">
        <div className="lab-post__meta">
          <Badge variant="accent" dot>
            {meta.kind}
          </Badge>
          {meta.status !== undefined && (
            <Badge variant={meta.status.variant}>{meta.status.label}</Badge>
          )}
          <time dateTime={meta.date}>{fmtDate(meta.date)}</time>
          <span className="lab-dot">·</span>
          <span>{meta.read} min read</span>
          <span className="lab-dot">·</span>
          <span className="lab-post__sha">
            <Icon name="git-commit" size={13} />
            rev {meta.rev}
          </span>
        </div>
        <h1 className="lab-post__title">{meta.title}</h1>
        <p className="lab-post__standfirst">{meta.excerpt}</p>
        <div className="lab-post__byline">
          <Avatar name="Romeo Sarkar" size={30} ring />
          <span className="lab-post__author">romeo sarkar</span>
          <div className="lab-post__tags">
            {meta.tags.map((t) => (
              <Tag key={t} size="sm" href={toHref({ page: 'notes', tag: t })}>
                {t}
              </Tag>
            ))}
          </div>
        </div>
      </header>
      <div className="lab-post__cols">
        {/* The block menu is a mouse shortcut; each action also exists for keyboard users
            (TOC "copy link", the comment composer, ⌘K search). */}
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
        <article className="prose lab-prose" aria-label={meta.title} onContextMenu={onContextMenu}>
          <article.Body />
        </article>
        <div className="lab-toc">
          <div className="lab-toc__sticky">
            <TableOfContents items={article.toc} offset={72} />
            <div className="lab-toc__share">
              <Button
                variant="ghost"
                size="sm"
                leadingIcon="link"
                onClick={() => {
                  copy(toHref({ page: 'post', slug }), 'Post link');
                }}
              >
                copy link
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leadingIcon="pencil"
                onClick={() => {
                  toast({ icon: 'pencil', message: 'Edit mode is the next stage' });
                }}
              >
                edit post
              </Button>
            </div>
            <p className="lab-toc__tip">
              <Icon name="mouse" size={12} />
              right-click any block to link to it
            </p>
          </div>
        </div>
      </div>
      <div className="lab-post__pager">
        <Pagination
          {...(older === undefined
            ? {}
            : { prev: { title: older.title, href: toHref({ page: 'post', slug: older.slug }) } })}
          {...(newer === undefined
            ? {}
            : { next: { title: newer.title, href: toHref({ page: 'post', slug: newer.slug }) } })}
        />
      </div>
      <div className="lab-post__comments">
        <CommentThread
          repo="romeosarkar10x/lab"
          signedIn
          comments={comments}
          quote={quote}
          onClearQuote={() => {
            setQuote(null);
          }}
          onSubmit={submit}
          onAnchorClick={(a) => {
            if (a.hash !== undefined) flash(a.hash.slice(1));
          }}
          composerRef={composerRef}
          composerHighlight={glow}
        />
      </div>
      {menu !== null && (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          context={{ icon: 'pilcrow', label: menu.label, quote: clip(menu.text, 80) }}
          items={menuItems(menu)}
          footer="shift + right-click for the browser menu"
          onClose={() => {
            setMenu(null);
          }}
        />
      )}
    </div>
  );
}
