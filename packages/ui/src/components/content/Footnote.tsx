import type { ComponentProps, MouseEvent, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { scrollToId } from '../../lib/scroll.ts';
import './Footnote.css';

export interface FootnoteProps extends ComponentProps<'span'> {
  /** Footnote number; links to `#fn-{n}` in a FootnoteList. */
  readonly n: number;
  /** Note content shown in the hover preview. */
  readonly children?: ReactNode;
}

export interface FootnoteNote {
  readonly n: number;
  readonly content: ReactNode;
}

export interface FootnoteListProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  readonly notes: readonly FootnoteNote[];
  readonly title?: string;
}

const jump = (id: string, offset: number) => (e: MouseEvent<HTMLAnchorElement>) => {
  if (scrollToId(id, offset)) e.preventDefault();
};

/** Footnote reference: `[n]` with a hover preview of the note; click jumps to the note list. */
export function Footnote({ n, children, className, ...rest }: FootnoteProps) {
  const id = String(n);
  return (
    <span className={cx('r10-pop-host', className)} {...rest}>
      <a
        className="r10-fn"
        id={`fnref-${id}`}
        href={`#fn-${id}`}
        onClick={jump(`fn-${id}`, 120)}
        aria-describedby={`fnpop-${id}`}
      >
        [{n}]
      </a>
      <span className="r10-pop" role="tooltip" id={`fnpop-${id}`}>
        <span className="r10-pop__h">note {n}</span>
        {children}
      </span>
    </span>
  );
}

/** Numbered notes list for the end of a post; each note links back to its reference. */
export function FootnoteList({ notes, title = 'notes', className, ...rest }: FootnoteListProps) {
  return (
    <section className={cx('r10-fnl', className)} {...rest}>
      <div className="r10-fnl__h">{title}</div>
      <ol>
        {notes.map((note) => {
          const id = String(note.n);
          return (
            <li key={id} id={`fn-${id}`} value={note.n}>
              {note.content}
              <a
                className="r10-fnl__back"
                href={`#fnref-${id}`}
                onClick={jump(`fnref-${id}`, 160)}
                aria-label="Back to reference"
              >
                ↩
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
