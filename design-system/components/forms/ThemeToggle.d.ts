export interface ThemeToggleProps {
  /** Controlled theme. Omit for uncontrolled (reads/writes `data-theme`). */
  value?: 'light' | 'dark';
  onChange?: (theme: 'light' | 'dark') => void;
  /** Element whose `data-theme` is set. Default: document root. */
  target?: HTMLElement | null;
  size?: 'md' | 'lg';
  className?: string;
}

/** Light/ink segmented theme toggle. */
export function ThemeToggle(props: ThemeToggleProps): JSX.Element;
