import React from 'react';
import { IconName } from '../core/Icon';

export interface CrumbItem {
  label: string;
  href?: string;
  icon?: IconName;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** Trail items — the last is treated as the current page. */
  items: CrumbItem[];
}

/** Monospace breadcrumb trail with chevron separators. */
export function Breadcrumb(props: BreadcrumbProps): JSX.Element;
