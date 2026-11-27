import {
  CommitBadge,
  IconButton,
  Logo,
  SearchBar,
  ThemeToggle,
  Tooltip,
} from '@romeosarkar10x-lab/ui';
import { useEffect, useState } from 'react';

import { Link, useApp } from '../context.tsx';

export interface HeaderProps {
  readonly navOpen: boolean;
  readonly onToggleNav: () => void;
}

export function Header({ navOpen, onToggleNav }: HeaderProps) {
  const { openPalette, toast } = useApp();
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIsFull(document.fullscreenElement !== null);
    };
    document.addEventListener('fullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
    };
  }, []);

  const toggleFull = () => {
    const req =
      document.fullscreenElement === null
        ? document.documentElement.requestFullscreen()
        : document.exitFullscreen();
    req.catch(() => {
      toast({ icon: 'maximize', message: 'fullscreen is blocked in this frame' });
    });
  };

  return (
    <header className="lab-hd">
      <div className="lab-hd__in">
        <span className="lab-hd__menu">
          <IconButton
            icon={navOpen ? 'x' : 'menu'}
            label={navOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={navOpen}
            aria-controls="lab-left"
            onClick={onToggleNav}
          />
        </span>
        <Link to={{ page: 'home' }} className="lab-hd__brand" aria-label="romeosarkar10x-lab home">
          <Logo size={19} />
        </Link>
        <div className="lab-hd__search">
          <SearchBar
            onClick={() => {
              openPalette();
            }}
          />
        </div>
        <div className="lab-hd__right">
          <span className="lab-hd__commit">
            <CommitBadge version="v2.3.1" sha="4a9f2c1" status="ok" href="#/builds/ropey-notes" />
          </span>
          <span className="lab-hd__div" />
          <ThemeToggle />
          <Tooltip
            className="lab-hd__full"
            label={isFull ? 'Exit fullscreen' : 'Fullscreen'}
            side="bottom"
          >
            <IconButton
              icon={isFull ? 'minimize' : 'maximize'}
              label={isFull ? 'Exit fullscreen' : 'Fullscreen'}
              onClick={toggleFull}
            />
          </Tooltip>
          <Tooltip className="lab-hd__gh" label="Source on GitHub" side="bottom">
            <IconButton
              icon="github"
              label="GitHub"
              onClick={() => {
                window.open('https://github.com/romeosarkar10x', '_blank', 'noopener');
              }}
            />
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
