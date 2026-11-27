import React from 'react';

const CSS = `
.r10-toc{font-family:var(--font-sans);}
.r10-toc__title{font-family:var(--font-mono);font-size:10px;font-weight:600;text-transform:uppercase;
  letter-spacing:.13em;color:var(--text-subtle);margin:0 0 12px;}
.r10-toc__list{list-style:none;margin:0;padding:0;border-left:1.5px solid var(--border);}
.r10-toc__item{display:block;}
.r10-toc__link{display:block;padding:5px 0 5px 14px;margin-left:-1.5px;border-left:1.5px solid transparent;
  color:var(--text-subtle);text-decoration:none;font-size:13px;line-height:1.4;
  transition:color var(--dur-2) var(--ease),border-color var(--dur-2) var(--ease);text-wrap:pretty;}
.r10-toc__link:hover{color:var(--text);}
.r10-toc__link--d3{padding-left:26px;font-size:12.5px;}
.r10-toc__link--active{color:var(--accent-fg);border-left-color:var(--accent);font-weight:600;}
.r10-toc__link--d3.r10-toc__link--active{font-weight:500;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-toc-css')) {
  const s = document.createElement('style'); s.id = 'r10-toc-css'; s.textContent = CSS; document.head.appendChild(s);
}

function resolveContainer(sc) {
  if (!sc) return null;
  return typeof sc === 'string' ? document.querySelector(sc) : sc;
}

/**
 * Right-rail table of contents with scroll-spy. `items`: [{id, label, depth}].
 * Self-tracks the active heading via scroll unless `activeId` is supplied.
 */
export function TableOfContents({
  items = [], activeId, offset = 80, scrollContainer, title = 'On this page',
  onSelect, className = '', ...rest
}) {
  const [active, setActive] = React.useState(activeId || (items[0] && items[0].id));
  React.useEffect(() => { if (activeId != null) setActive(activeId); }, [activeId]);

  React.useEffect(() => {
    if (activeId != null) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let cur = items[0] && items[0].id;
        for (const it of items) {
          const el = document.getElementById(it.id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= offset + 14) cur = it.id; else break;
        }
        setActive(cur);
      });
    };
    const c = resolveContainer(scrollContainer) || window;
    c.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => { c.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [items, activeId, offset, scrollContainer]);

  const onClick = (e, it) => {
    const el = document.getElementById(it.id);
    if (!el) return;
    e.preventDefault();
    const cont = resolveContainer(scrollContainer);
    if (cont) {
      const top = el.getBoundingClientRect().top - cont.getBoundingClientRect().top + cont.scrollTop - offset;
      cont.scrollTo({ top, behavior: 'smooth' });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setActive(it.id);
    if (onSelect) onSelect(it);
  };

  return (
    <nav className={['r10-toc', className].filter(Boolean).join(' ')} aria-label="Table of contents" {...rest}>
      {title && <p className="r10-toc__title">{title}</p>}
      <ul className="r10-toc__list">
        {items.map((it) => (
          <li className="r10-toc__item" key={it.id}>
            <a
              href={'#' + it.id}
              className={[
                'r10-toc__link',
                (it.depth || 2) >= 3 && 'r10-toc__link--d3',
                active === it.id && 'r10-toc__link--active',
              ].filter(Boolean).join(' ')}
              onClick={(e) => onClick(e, it)}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
