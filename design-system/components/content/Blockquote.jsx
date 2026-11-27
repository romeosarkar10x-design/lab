import React from 'react';

const CSS = `
.r10-quote{position:relative;margin:0;padding:6px 0 6px 24px;border-left:3px solid var(--accent);}
.r10-quote__body{font-family:var(--font-display);font-weight:500;font-size:21px;line-height:1.45;
  letter-spacing:-.01em;color:var(--text);text-wrap:pretty;}
.r10-quote__body::before{content:"\\201C";position:absolute;left:14px;top:-6px;font-size:34px;
  line-height:1;color:var(--accent);font-family:var(--font-display);opacity:.5;}
.r10-quote__cite{display:flex;align-items:center;gap:8px;margin-top:12px;
  font-family:var(--font-mono);font-size:12px;color:var(--text-subtle);}
.r10-quote__cite::before{content:"";width:18px;height:1px;background:var(--border-strong);}
.r10-quote--plain{border-left-color:var(--border-strong);}
.r10-quote--plain .r10-quote__body::before{color:var(--text-faint);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-quote-css')) {
  const s = document.createElement('style'); s.id = 'r10-quote-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Pull-quote / blockquote with a Signal rule and optional citation. */
export function Blockquote({ children, cite, variant = 'accent', className = '', ...rest }) {
  return (
    <blockquote className={['r10-quote', variant === 'plain' && 'r10-quote--plain', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-quote__body">{children}</div>
      {cite && <footer className="r10-quote__cite">{cite}</footer>}
    </blockquote>
  );
}
