/** Building blocks shared by every article body. */
import type { Comment, TocItem } from '@romeosarkar10x-lab/ui';
import type { ComponentType, ReactNode } from 'react';

import type { PostSlug } from '../data/content.ts';

export type BlockKind =
  'p' | 'code' | 'callout' | 'figure' | 'table' | 'diagram' | 'quote' | 'list' | 'demo';

export interface ArticleDef {
  readonly toc: readonly TocItem[];
  readonly Body: ComponentType;
  readonly comments: readonly Comment[];
}

export type ArticleRegistry = Readonly<Record<PostSlug, ArticleDef>>;

/** A right-clickable, linkable block (the post's context menu looks for `data-block`). */
export function Block({
  id,
  kind,
  label,
  children,
}: {
  readonly id: string;
  readonly kind: BlockKind;
  /** Short human label for links and quotes ("rope.ts", "Fig. 2"…). */
  readonly label?: string;
  readonly children: ReactNode;
}) {
  return (
    <div data-block={id} data-kind={kind} {...(label === undefined ? {} : { 'data-label': label })}>
      {children}
    </div>
  );
}

/** Paragraph that is also a block. */
export function P({ id, children }: { readonly id: string; readonly children: ReactNode }) {
  return (
    <p data-block={id} data-kind="p">
      {children}
    </p>
  );
}

function Heading({
  level,
  id,
  children,
}: {
  readonly level: 2 | 3;
  readonly id: string;
  readonly children: string;
}) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <H id={id} data-block={id} data-kind="p" data-label={children}>
      {children}
      <a className="lab-anchor" href={`#${id}`} aria-label={`Link to “${children}”`}>
        #
      </a>
    </H>
  );
}

export const H2 = (p: { readonly id: string; readonly children: string }) => (
  <Heading level={2} {...p} />
);
export const H3 = (p: { readonly id: string; readonly children: string }) => (
  <Heading level={3} {...p} />
);

/** Builds the TOC from the same (id, label, depth) triples the headings use. */
export const toc = (...items: readonly (readonly [string, string, 2 | 3])[]): readonly TocItem[] =>
  items.map(([id, label, depth]) => ({ id, label, depth }));
