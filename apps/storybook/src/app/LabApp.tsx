import './app.css';

import { Toast } from '@romeosarkar10x-lab/ui';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { CommandPalette } from './chrome/CommandPalette.tsx';
import { SiteFooter } from './chrome/Footer.tsx';
import { Header } from './chrome/Header.tsx';
import { Sidebar } from './chrome/Sidebar.tsx';
import { AppContext, type AppApi, type ToastInput } from './context.tsx';
import { AboutPage, NotFoundPage } from './pages/About.tsx';
import { BuildPage, BuildsPage } from './pages/Builds.tsx';
import { HomePage } from './pages/Home.tsx';
import { ExperimentPage, LabPage } from './pages/Lab.tsx';
import { NotesPage } from './pages/Notes.tsx';
import { PostPage } from './pages/Post.tsx';
import { parseHref, routeKey, type Route } from './router.ts';

function Page({ route }: { readonly route: Route }): ReactNode {
  switch (route.page) {
    case 'home':
      return <HomePage />;
    case 'notes':
      return <NotesPage tag={route.tag} />;
    case 'post':
      return <PostPage slug={route.slug} />;
    case 'lab':
      return <LabPage />;
    case 'experiment':
      return <ExperimentPage slug={route.slug} />;
    case 'builds':
      return <BuildsPage />;
    case 'build':
      return <BuildPage slug={route.slug} />;
    case 'about':
      return <AboutPage />;
    case 'not-found':
      return <NotFoundPage path={route.path} />;
  }
}

const HOME: Route = { page: 'home' };

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

export interface LabAppProps {
  /** Where the app starts. Navigation after that is in-memory. */
  readonly initialRoute?: Route;
  /** Open the ⌘K palette on mount, pre-filled with this query. */
  readonly initialPalette?: string;
  /** Called on every navigation (handy for tests and the Storybook actions panel). */
  readonly onNavigate?: (to: Route) => void;
}

/** The whole lab blog: header, sidebar, routed pages, ⌘K palette and toasts. */
export function LabApp({ initialRoute = HOME, initialPalette, onNavigate }: LabAppProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [route, setRoute] = useState<Route>(initialRoute);
  const [palette, setPalette] = useState<{ readonly query: string } | null>(
    initialPalette === undefined ? null : { query: initialPalette },
  );
  const [navOpen, setNavOpen] = useState(false);
  const [toast, setToast] = useState<(ToastInput & { readonly key: number }) | null>(null);
  const toastKey = useRef(0);

  const navigate = useCallback(
    (to: Route) => {
      setRoute(to);
      setNavOpen(false);
      onNavigate?.(to);
      window.scrollTo({ top: 0 });
    },
    [onNavigate],
  );
  const showToast = useCallback((t: ToastInput) => {
    toastKey.current += 1;
    setToast({ ...t, key: toastKey.current });
  }, []);
  const openPalette = useCallback((query = '') => {
    setPalette({ query });
  }, []);
  const closePalette = useCallback(() => {
    setPalette(null);
  }, []);

  const api = useMemo<AppApi>(
    () => ({ route, navigate, toast: showToast, openPalette }),
    [route, navigate, showToast, openPalette],
  );

  // Route every `<a href="#/…">` in the app, including ones rendered by design-system components.
  useEffect(() => {
    const root = rootRef.current;
    if (root === null) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!(e.target instanceof Element)) return;
      const a = e.target.closest('a');
      if (a === null || a.target === '_blank') return;
      const href = a.getAttribute('href');
      if (href === null) return;
      if (href === '#') {
        e.preventDefault();
      } else if (href.startsWith('#/')) {
        e.preventDefault();
        navigate(parseHref(href));
      }
    };
    root.addEventListener('click', onClick);
    return () => {
      root.removeEventListener('click', onClick);
    };
  }, [navigate]);

  // ⌘K / Ctrl-K toggles the palette; "/" opens it when you're not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => (p === null ? { query: '' } : null));
      } else if (e.key === '/' && !isTyping(e.target)) {
        e.preventDefault();
        setPalette({ query: '' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <AppContext value={api}>
      <div className="lab-app" ref={rootRef}>
        <a className="lab-skip" href="#lab-main">
          skip to content
        </a>
        <Header
          navOpen={navOpen}
          onToggleNav={() => {
            setNavOpen((o) => !o);
          }}
        />
        <div className="lab-shell">
          <Sidebar route={route} open={navOpen} />
          <main className="lab-content" id="lab-main" tabIndex={-1}>
            <Page key={routeKey(route)} route={route} />
            <SiteFooter />
          </main>
        </div>
        {palette !== null && <CommandPalette initialQuery={palette.query} onClose={closePalette} />}
        {toast !== null &&
          (toast.action === undefined ? (
            <Toast
              key={toast.key}
              message={toast.message}
              icon={toast.icon ?? 'check'}
              {...(toast.detail === undefined ? {} : { detail: toast.detail })}
              onClose={() => {
                setToast(null);
              }}
            />
          ) : (
            <Toast
              key={toast.key}
              message={toast.message}
              icon={toast.icon ?? 'check'}
              {...(toast.detail === undefined ? {} : { detail: toast.detail })}
              action={toast.action.label}
              onAction={toast.action.run}
              onClose={() => {
                setToast(null);
              }}
            />
          ))}
      </div>
    </AppContext>
  );
}
