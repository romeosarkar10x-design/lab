(() => {
const { Logo, SearchBar, CommitBadge, ThemeToggle, IconButton, Tooltip, TreeNav, Tag, Icon, Kbd, Badge, Button } = window.Romeosarkar10xLabDesignSystem_d68f04;
/* ================= chrome ================= */
function LabHeader({ onHome, onOpenSearch, onToggleFull, isFull }) {
  return (
    <header className="lab-hd">
      <div className="lab-hd__in">
        <button className="lab-hd__brand" onClick={onHome} aria-label="Home"><Logo size={19} /></button>
        <div className="lab-hd__search"><SearchBar onClick={onOpenSearch} /></div>
        <div className="lab-hd__right">
          <span className="lab-hd__commit"><CommitBadge version="v2.3.1" sha="4a9f2c1" status="ok" href="#commit" /></span>
          <span className="lab-hd__div" />
          <ThemeToggle />
          <Tooltip label="Fullscreen" side="bottom">
            <IconButton icon={isFull ? 'minimize' : 'maximize'} label="Fullscreen" onClick={onToggleFull} />
          </Tooltip>
          <Tooltip label="Source on GitHub" side="bottom">
            <IconButton icon="github" label="GitHub" onClick={() => window.open('https://github.com/romeosarkar10x/lab', '_blank')} />
          </Tooltip>
        </div>
      </div>
    </header>
  );
}

function LabLeftSidebar({ posts, builds, activeSlug, onSelect, onHome }) {
  return (
    <aside className="lab-left">
      <div className="lab-left__scroll">
        <div className="lab-left__group">
          <div className="lab-left__group-h"><Icon name="book-open" size={12} />Topics</div>
          <TreeNav items={TOPIC_TREE} maxDepth={3} activeId={activeSlug || undefined}
            onNavigate={(node) => { if (POST_SLUGS.has(node.id)) onSelect(node.id); }} />
        </div>
        <div className="lab-left__group">
          <div className="lab-left__group-h"><Icon name="folder" size={12} />Builds</div>
          <TreeNav items={BUILD_TREE} maxDepth={3} onNavigate={() => {}} />
        </div>
        <div className="lab-left__tags">
          <div className="lab-left__tags-h">Tags</div>
          <div className="lab-left__tags-row">
            {['rust','systems','webgpu','compilers','editors','perf'].map((t) => <Tag as="button" size="sm" key={t}>{t}</Tag>)}
          </div>
        </div>
      </div>
      <div className="lab-left__foot">
        <a href="#rss" className="lab-left__foot-link"><Icon name="rss" size={14} />feed</a>
        <a href="#gh" className="lab-left__foot-link"><Icon name="github" size={14} />github</a>
      </div>
    </aside>
  );
}

function LabCommandPalette({ open, onClose, posts, onSelect, initialQuery = '' }) {
  const [q, setQ] = React.useState('');
  const [sel, setSel] = React.useState(0);
  const inputRef = React.useRef(null);
  const ql = q.trim().toLowerCase();
  const results = posts.filter((p) => !ql || p.title.toLowerCase().includes(ql) || p.tags.join(' ').includes(ql));

  React.useEffect(() => {
    if (!open) return;
    setQ(initialQuery || ''); setSel(0);
    const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
    return () => clearTimeout(t);
  }, [open, initialQuery]);
  React.useEffect(() => { setSel(0); }, [q]);
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
      else if (e.key === 'Enter') { e.preventDefault(); const r = results[sel]; if (r) { onSelect(r.slug); onClose(); } }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, sel]); // eslint-disable-line

  if (!open) return null;
  return (
    <div className="lab-cmd" onMouseDown={onClose}>
      <div className="lab-cmd__panel" onMouseDown={(e) => e.stopPropagation()}>
        <div className="lab-cmd__input">
          <Icon name="search" size={18} />
          <input ref={inputRef} placeholder="search the lab…" value={q} onChange={(e) => setQ(e.target.value)} />
          <Kbd>Esc</Kbd>
        </div>
        <div className="lab-cmd__results">
          {results.length === 0 && <div className="lab-cmd__empty">no titles match “{q}” · full-text search lands with the backend</div>}
          {results.map((p, idx) => (
            <button
              key={p.slug}
              className={'lab-cmd__item' + (idx === sel ? ' lab-cmd__item--active' : '')}
              onMouseEnter={() => setSel(idx)}
              onClick={() => { onSelect(p.slug); onClose(); }}
            >
              <Icon name="file-text" size={16} />
              <span className="lab-cmd__item-t">{p.title}</span>
              <span className="lab-cmd__item-m">{p.date}</span>
            </button>
          ))}
        </div>
        <div className="lab-cmd__foot">
          <span><Kbd keys="↑+↓" /> navigate</span>
          <span><Kbd>↵</Kbd> open</span>
          <span className="lab-cmd__foot-by">searching {posts.length} notes</span>
        </div>
      </div>
    </div>
  );
}

function ReadingProgress() {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        setP(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
      });
    };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    on();
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return <div className="lab-progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

/* ================= home ================= */
function PostCard({ post, onSelect }) {
  return (
    <article className="lab-pc" onClick={() => onSelect(post.slug)}>
      <div className="lab-pc__meta">
        {post.status && <Badge variant={post.status.variant} dot>{post.status.label}</Badge>}
        <span className="lab-pc__date">{post.date}</span>
        <span className="lab-pc__dot">·</span>
        <span>{post.read} min read</span>
      </div>
      <h3 className="lab-pc__title">{post.title}</h3>
      <p className="lab-pc__excerpt">{post.excerpt}</p>
      <div className="lab-pc__tags">
        {post.tags.map((t) => <Tag as="span" size="sm" key={t}>{t}</Tag>)}
        <span className="lab-pc__more">read note <Icon name="arrow-right" size={14} /></span>
      </div>
    </article>
  );
}
function BuildCard({ build }) {
  return (
    <a className="lab-bc" href="#build">
      <div className="lab-bc__top">
        <span className="lab-bc__ico"><Icon name="folder" size={16} /></span>
        <span className="lab-bc__name">{build.title}</span>
        {build.wip && <Badge variant="warning">wip</Badge>}
      </div>
      <p className="lab-bc__desc">{build.desc}</p>
      <div className="lab-bc__foot">
        <span className="lab-bc__lang"><span className="lab-bc__lang-dot" style={{ background: build.color }} />{build.lang}</span>
        <span className="lab-bc__stars"><Icon name="star" size={13} />{build.stars}</span>
      </div>
    </a>
  );
}
function HomeView({ posts, builds, onSelect }) {
  return (
    <div className="lab-home">
      <section className="lab-hero grid-texture">
        <div className="lab-hero__in">
          <span className="mono-label lab-hero__kicker">romeosarkar10x-lab // est. 2023</span>
          <h1 className="lab-hero__title">a lab notebook for<br />things i build &amp; break.</h1>
          <p className="lab-hero__sub">short writeups of experiments, dead ends, and the occasional thing that actually worked. mostly systems, graphics, and developer tools.</p>
          <div className="lab-hero__cta">
            <Button variant="primary" hard trailingIcon="arrow-right" onClick={() => onSelect(posts[0].slug)}>read the latest</Button>
            <Button variant="secondary" leadingIcon="rss" as="a" href="#feed">subscribe</Button>
          </div>
        </div>
      </section>
      <section className="lab-sec">
        <div className="lab-sec__head">
          <h2 className="lab-sec__title">field notes</h2>
          <a className="lab-sec__all" href="#all">all {posts.length} notes <Icon name="arrow-right" size={14} /></a>
        </div>
        <div className="lab-notes">{posts.map((p) => <PostCard key={p.slug} post={p} onSelect={onSelect} />)}</div>
      </section>
      <section className="lab-sec">
        <div className="lab-sec__head">
          <h2 className="lab-sec__title">builds</h2>
          <span className="mono-label">open source · mit</span>
        </div>
        <div className="lab-builds">{builds.map((b) => <BuildCard key={b.title} build={b} />)}</div>
      </section>
    </div>
  );
}


Object.assign(window, { LabHeader, LabLeftSidebar, LabCommandPalette, ReadingProgress, PostCard, BuildCard, HomeView });

})();
