import { CommitBadge, Icon, Logo } from '@romeosarkar10x-lab/ui';

import { Link } from '../context.tsx';

export function SiteFooter() {
  return (
    <footer className="lab-foot">
      <div className="lab-foot__brand">
        <Logo size={16} />
        <p>notes to my future self. written in the open, mistakes included.</p>
      </div>
      <nav className="lab-foot__links" aria-label="Footer">
        <Link to={{ page: 'notes' }}>field notes</Link>
        <Link to={{ page: 'lab' }}>the lab</Link>
        <Link to={{ page: 'builds' }}>builds</Link>
        <Link to={{ page: 'about' }}>about</Link>
        <a href="#/feed.xml">
          <Icon name="rss" size={13} />
          rss
        </a>
      </nav>
      <div className="lab-foot__meta">
        <CommitBadge version="v2.3.1" sha="4a9f2c1" status="ok" href="#/builds/ropey-notes" />
        <span>astro · cloudflare pages · mit</span>
      </div>
    </footer>
  );
}
