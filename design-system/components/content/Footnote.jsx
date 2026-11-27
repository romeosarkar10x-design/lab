import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-pop-host{position:relative;display:inline;}
.r10-pop{position:absolute;z-index:var(--z-tooltip);left:50%;bottom:calc(100% + 8px);transform:translate(-50%,4px);width:max-content;max-width:300px;
  background:var(--surface-raised);border:1px solid var(--border-strong);border-radius:var(--radius-md);box-shadow:var(--shadow-lg);
  padding:10px 12px;font-family:var(--font-sans);font-size:13px;line-height:1.55;font-weight:400;font-style:normal;color:var(--text);text-align:left;
  opacity:0;pointer-events:none;transition:opacity var(--dur-2) var(--ease),transform var(--dur-2) var(--ease);white-space:normal;}
.r10-pop-host:hover > .r10-pop,.r10-pop-host:focus-within > .r10-pop{opacity:1;transform:translate(-50%,0);pointer-events:auto;}
.r10-pop code{font-family:var(--font-mono);font-size:.88em;background:var(--surface-sunken);padding:.05em .3em;border-radius:var(--radius-xs);}
.r10-pop__h{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);margin-bottom:5px;}
.r10-fn{font-family:var(--font-mono);font-size:.68em;font-weight:600;vertical-align:super;line-height:0;color:var(--accent-fg);text-decoration:none;
  padding:0 .15em;border-radius:var(--radius-xs);}
.r10-fn:hover,.r10-fn:focus{background:var(--accent-wash);outline:none;}
.r10-fnl{margin-top:2.4em;padding-top:1em;border-top:1px solid var(--border);font-size:13.5px;line-height:1.6;color:var(--text-muted);}
.r10-fnl__h{font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--text-subtle);margin-bottom:8px;}
.r10-fnl ol{margin:0;padding-left:1.4em;}
.r10-fnl li{margin:.35em 0;}
.r10-fnl li::marker{font-family:var(--font-mono);color:var(--text-subtle);}
.r10-fnl__back{margin-left:6px;color:var(--accent-fg);text-decoration:none;font-family:var(--font-mono);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-fn-css')) {
  const s = document.createElement('style'); s.id = 'r10-fn-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Footnote reference: superscript number with a hover preview of the note; click jumps to the note list. */
export function Footnote({ n, children, className = '', ...rest }) {
  const jump = (e) => {
    e.preventDefault();
    const el = document.getElementById('fn-' + n);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
  };
  return (
    <span className={['r10-pop-host', className].filter(Boolean).join(' ')} {...rest}>
      <a className="r10-fn" id={'fnref-' + n} href={'#fn-' + n} onClick={jump} aria-describedby={'fnpop-' + n}>[{n}]</a>
      <span className="r10-pop" role="tooltip" id={'fnpop-' + n}><span className="r10-pop__h">note {n}</span>{children}</span>
    </span>
  );
}

/** Numbered notes list for the end of a post; each note links back to its reference. */
export function FootnoteList({ notes = [], title = 'notes', className = '', ...rest }) {
  const back = (n) => (e) => {
    e.preventDefault();
    const el = document.getElementById('fnref-' + n);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 160, behavior: 'smooth' });
  };
  return (
    <section className={['r10-fnl', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-fnl__h">{title}</div>
      <ol>
        {notes.map((no) => (
          <li key={no.n} id={'fn-' + no.n} value={no.n}>{no.content}<a className="r10-fnl__back" href={'#fnref-' + no.n} onClick={back(no.n)} aria-label="Back to reference">↩</a></li>
        ))}
      </ol>
    </section>
  );
}
