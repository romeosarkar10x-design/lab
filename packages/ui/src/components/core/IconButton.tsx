import type { ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from './Icon.tsx';
import './IconButton.css';

export interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** Icon name from the registry. */
  readonly icon: IconName;
  /** Accessible label (required) — used for aria-label + tooltip. */
  readonly label: string;
  readonly variant?: 'ghost' | 'outline';
  readonly size?: 'sm' | 'md' | 'lg';
  /** Toggled/selected appearance (Signal wash). */
  readonly active?: boolean;
}

const ICON_PX = { sm: 15, md: 17, lg: 19 } as const satisfies Record<
  NonNullable<IconButtonProps['size']>,
  number
>;

/** Square icon-only control — header chrome, toolbars. `label` is required for AT. */
export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  active = false,
  className,
  ...rest
}: IconButtonProps) {
  const cls = cx(
    'r10-iconbtn',
    variant === 'outline' && 'r10-iconbtn--outline',
    active && 'r10-iconbtn--active',
    size !== 'md' && `r10-iconbtn--${size}`,
    className,
  );
  return (
    <button type="button" className={cls} aria-label={label} title={label} {...rest}>
      <Icon name={icon} size={ICON_PX[size]} />
    </button>
  );
}
