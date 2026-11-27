import React from 'react';

const CSS = `
.r10-figure{margin:0;display:flex;flex-direction:column;gap:10px;}
.r10-figure__frame{position:relative;border:1px solid var(--border-strong);border-radius:var(--radius-md);
  background:var(--surface);background-image:var(--grid-dot);background-size:var(--grid-size) var(--grid-size);
  padding:22px;display:flex;align-items:center;justify-content:center;overflow:hidden;}
.r10-figure__frame img{max-width:100%;height:auto;display:block;border-radius:var(--radius-sm);}
.r10-figure__corner{position:absolute;width:9px;height:9px;border-color:var(--border-strong);}
.r10-figure__corner--tl{top:7px;left:7px;border-top:1.5px solid;border-left:1.5px solid;}
.r10-figure__corner--tr{top:7px;right:7px;border-top:1.5px solid;border-right:1.5px solid;}
.r10-figure__corner--bl{bottom:7px;left:7px;border-bottom:1.5px solid;border-left:1.5px solid;}
.r10-figure__corner--br{bottom:7px;right:7px;border-bottom:1.5px solid;border-right:1.5px solid;}
.r10-figure__cap{display:flex;gap:8px;align-items:baseline;font-family:var(--font-sans);
  font-size:13px;line-height:1.5;color:var(--text-muted);}
.r10-figure__lbl{flex:none;font-family:var(--font-mono);font-size:10px;font-weight:600;
  text-transform:uppercase;letter-spacing:.12em;color:var(--accent-fg);}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-figure-css')) {
  const s = document.createElement('style'); s.id = 'r10-figure-css'; s.textContent = CSS; document.head.appendChild(s);
}

const pad = (n) => String(n).padStart(2, '0');

/** Framed figure with grid-paper backing, corner ticks, and a "FIG. NN" caption. */
export function Figure({ index = 1, caption, src, alt = '', children, corners = true, className = '', ...rest }) {
  return (
    <figure className={['r10-figure', className].filter(Boolean).join(' ')} {...rest}>
      <div className="r10-figure__frame">
        {corners && <>
          <span className="r10-figure__corner r10-figure__corner--tl" />
          <span className="r10-figure__corner r10-figure__corner--tr" />
          <span className="r10-figure__corner r10-figure__corner--bl" />
          <span className="r10-figure__corner r10-figure__corner--br" />
        </>}
        {src ? <img src={src} alt={alt} /> : children}
      </div>
      {caption && (
        <figcaption className="r10-figure__cap">
          <span className="r10-figure__lbl">Fig.&nbsp;{pad(index)}</span>
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
