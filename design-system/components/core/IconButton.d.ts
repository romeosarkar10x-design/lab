import { IconName } from './Icon';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon name from the registry. */
  icon: IconName;
  /** Accessible label (required) — used for aria-label + tooltip. */
  label: string;
  variant?: 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  /** Toggled/selected appearance (Signal wash). */
  active?: boolean;
}

/** Square icon-only control for header chrome and toolbars. */
export function IconButton(props: IconButtonProps): JSX.Element;
