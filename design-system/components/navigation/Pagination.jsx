import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-pager{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.r10-pager__card{display:flex;flex-direction:column;gap:6px;padding:14px 16px;text-decoration:none;
  border:1px solid var(--border);border-radius:var(--radius-md);background:var(--surface);
  transition:border-color var(--dur-2) var(--ease),background var(--dur-2) var(--ease),transform var(--dur-1) var(--ease),box-shadow var(--dur-2) var(--ease);}
.r10-pager__card:hover{border-color:var(--accent);box-shadow:var(--shadow-sm);}
.r10-pager__card--next{text-align:right;align-items:flex-end;}
.r10-pager__dir{display:flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10px;
  text-transform:uppercase;letter-spacing:.12em;color:var(--text-subtle);}
.r10-pager__card:hover .r10-pager__dir{color:var(--accent-fg);}
.r10-pager__card--next .r10-pager__dir{flex-direction:row-reverse;}
.r10-pager__title{font-family:var(--font-display);font-weight:600;font-size:15px;color:var(--text);
  letter-spacing:-.01em;line-height:1.3;}
.r10-pager__card--empty{visibility:hidden;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-pager-css')) {
  const s = document.createElement('style'); s.id = 'r10-pager-css'; s.textContent = CSS; document.head.appendChild(s);
}

function Card({ post, dir }) {
  if (!post) return <span className="r10-pager__card r10-pager__card--empty" aria-hidden="true" />;
  const next = dir === 'next';
  return (
    <a className={['r10-pager__card', next && 'r10-pager__card--next'].filter(Boolean).join(' ')} href={post.href || '#'}>
      <span className="r10-pager__dir">
        <Icon name={next ? 'arrow-right' : 'arrow-left'} size={13} />
        {next ? 'next' : 'previous'}
      </span>
      <span className="r10-pager__title">{post.title}</span>
    </a>
  );
}

/** Previous/next article navigation footer. `prev` / `next`: {title, href}. */
export function Pagination({ prev, next, className = '', ...rest }) {
  return (
    <nav className={['r10-pager', className].filter(Boolean).join(' ')} aria-label="Post navigation" {...rest}>
      <Card post={prev} dir="prev" />
      <Card post={next} dir="next" />
    </nav>
  );
}
