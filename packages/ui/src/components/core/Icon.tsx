import type { ComponentProps } from 'react';

import { ICONS, type IconName } from './icons.ts';

export type { IconName } from './icons.ts';
export { ICONS, ICON_NAMES } from './icons.ts';

export interface IconProps extends Omit<
  ComponentProps<'svg'>,
  'children' | 'dangerouslySetInnerHTML' | 'name'
> {
  /** Icon name from the inlined registry (Tabler geometry; maps to react-icons/tb). */
  readonly name: IconName;
  /** Pixel size (width = height). Default 18. */
  readonly size?: number;
  /** Stroke width. Default 2. */
  readonly strokeWidth?: number;
  /** Accessible label; when set the icon is exposed to AT, otherwise hidden. */
  readonly title?: string;
}

/** Inline SVG icon. Geometry comes only from the typed registry, so the markup is trusted. */
export function Icon({
  name,
  size = 18,
  strokeWidth = 2,
  className,
  style,
  title,
  ...rest
}: IconProps) {
  const labelled = title !== undefined && title !== '';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className === undefined ? 'r10-icon' : `r10-icon ${className}`}
      style={{ display: 'block', flex: 'none', ...style }}
      {...(labelled ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      // Registry strings are compile-time constants — never user input.
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
      {...rest}
    />
  );
}
