import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-commit{display:inline-flex;align-items:center;gap:0;font-family:var(--font-mono);font-size:11.5px;
  border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;background:var(--surface);
  text-decoration:none;height:26px;}
.r10-commit__seg{display:inline-flex;align-items:center;gap:5px;padding:0 8px;height:100%;color:var(--text-muted);}
.r10-commit__seg--ver{background:var(--surface-sunken);border-right:1px solid var(--border);
  color:var(--text);font-weight:600;}
.r10-commit__seg--sha{color:var(--accent-fg);}
.r10-commit--link{cursor:pointer;}
.r10-commit--link:hover{border-color:var(--border-strong);}
.r10-commit--link:hover .r10-commit__seg--sha{text-decoration:underline;text-underline-offset:2px;}
.r10-commit__dot{width:6px;height:6px;border-radius:999px;flex:none;}
.r10-commit__dot--ok{background:var(--success);}
.r10-commit__dot--building{background:var(--warning);animation:r10-pulse 1.4s var(--ease-in-out) infinite;}
.r10-commit__dot--failed{background:var(--danger);}
@keyframes r10-pulse{0%,100%{opacity:1}50%{opacity:.35}}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-commit-css')) {
  const s = document.createElement('style'); s.id = 'r10-commit-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Version + commit-SHA chip for the header. Optional build `status`
 * (ok · building · failed) shows a status dot. Renders as a link when `href` set.
 */
export function CommitBadge({ version, sha, status, href, className = '', ...rest }) {
  const Tag = href ? 'a' : 'span';
  return (
    <Tag
      className={['r10-commit', href && 'r10-commit--link', className].filter(Boolean).join(' ')}
      href={href}
      title={sha ? `commit ${sha}` : undefined}
      {...rest}
    >
      {version && <span className="r10-commit__seg r10-commit__seg--ver">{version}</span>}
      {sha && (
        <span className="r10-commit__seg r10-commit__seg--sha">
          <Icon name="git-commit" size={13} />{sha}
        </span>
      )}
      {status && (
        <span className="r10-commit__seg">
          <span className={`r10-commit__dot r10-commit__dot--${status}`} />
        </span>
      )}
    </Tag>
  );
}
