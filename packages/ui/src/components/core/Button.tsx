import type { ComponentProps, ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from './Icon.tsx';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonOwnProps {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  /** Leading icon (registry name). */
  readonly leadingIcon?: IconName;
  /** Trailing icon (registry name). */
  readonly trailingIcon?: IconName;
  /** Brutalist hard-offset shadow; press translates into it. */
  readonly hard?: boolean;
  /** Full-width. */
  readonly block?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

export type ButtonAsButtonProps = ButtonOwnProps &
  Omit<ComponentProps<'button'>, keyof ButtonOwnProps> & {
    /** Render element. Default `'button'`. */
    readonly as?: 'button';
  };

export type ButtonAsLinkProps = ButtonOwnProps &
  Omit<ComponentProps<'a'>, keyof ButtonOwnProps | 'href'> & {
    readonly as: 'a';
    readonly href: string;
  };

/** Discriminated on `as`: anchor props are only accepted (and `href` required) with `as="a"`. */
export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

function domProps<P extends ButtonOwnProps & { readonly as?: string }>({
  variant: _variant,
  size: _size,
  leadingIcon: _leadingIcon,
  trailingIcon: _trailingIcon,
  hard: _hard,
  block: _block,
  as: _as,
  className: _className,
  children: _children,
  ...rest
}: P) {
  return rest;
}

/** Primary action control. Mono label, four intents, optional hard-shadow + icons. */
export function Button(props: ButtonProps) {
  const {
    variant = 'secondary',
    size = 'md',
    leadingIcon,
    trailingIcon,
    hard = false,
    block = false,
    className,
    children,
  } = props;
  const cls = cx(
    'r10-btn',
    `r10-btn--${variant}`,
    size !== 'md' && `r10-btn--${size}`,
    hard && 'r10-btn--hard',
    block && 'r10-btn--block',
    className,
  );
  const ic = size === 'sm' ? 14 : 16;
  const content = (
    <>
      {leadingIcon !== undefined && <Icon name={leadingIcon} size={ic} />}
      {children}
      {trailingIcon !== undefined && <Icon name={trailingIcon} size={ic} />}
    </>
  );
  if (props.as === 'a') {
    return (
      <a {...domProps(props)} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...domProps(props)} className={cls}>
      {content}
    </button>
  );
}
