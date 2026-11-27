(() => {
/* App shell: routing between home and post, palette, toasts. */
const { Toast } = window.Romeosarkar10xLabDesignSystem_d68f04;

function App() {
  const [view, setView] = React.useState(() => (location.hash.includes('b=') ? 'post' : 'home'));
  const [slug, setSlug] = React.useState(POSTS[0].slug);
  const [palette, setPalette] = React.useState({ open: false, q: '' });
  const [isFull, setIsFull] = React.useState(false);
  const [toastState, setToastState] = React.useState(null);
  const toast = React.useCallback((t) => setToastState({ ...t, key: Date.now() }), []);

  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => ({ open: !p.open, q: '' })); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openPost = (s) => { setSlug(s); setView('post'); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} window.scrollTo({ top: 0 }); };
  const goHome = () => { setView('home'); window.scrollTo({ top: 0 }); };
  const toggleFull = () => {
    try {
      if (!document.fullscreenElement) { (document.documentElement.requestFullscreen || (() => {})).call(document.documentElement); setIsFull(true); }
      else { (document.exitFullscreen || (() => {})).call(document); setIsFull(false); }
    } catch (e) { setIsFull((f) => !f); }
  };

  const idx = POSTS.findIndex((p) => p.slug === slug);
  const post = POSTS[idx] || POSTS[0];

  return (
    <div className="lab-app">
      <LabHeader onHome={goHome} onOpenSearch={() => setPalette({ open: true, q: '' })} onToggleFull={toggleFull} isFull={isFull} />
      <div className={'lab-shell' + (view === 'post' ? ' lab-shell--post' : '')}>
        <LabLeftSidebar posts={POSTS} builds={BUILDS} activeSlug={view === 'post' ? slug : null} onSelect={openPost} onHome={goHome} />
        <div className="lab-content">
          {view === 'home'
            ? <HomeView posts={POSTS} builds={BUILDS} onSelect={openPost} />
            : <PostView key={post.slug} post={post} prev={POSTS[idx + 1]} next={POSTS[idx - 1]} toast={toast} onSearch={(q) => setPalette({ open: true, q })} />}
        </div>
      </div>
      <LabCommandPalette open={palette.open} initialQuery={palette.q} onClose={() => setPalette({ open: false, q: '' })} posts={POSTS} onSelect={openPost} />
      {toastState && <Toast key={toastState.key} {...toastState} onClose={() => setToastState(null)} onAction={() => { toastState.onAction && toastState.onAction(); setToastState(null); }} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app-root')).render(<App />);

})();
