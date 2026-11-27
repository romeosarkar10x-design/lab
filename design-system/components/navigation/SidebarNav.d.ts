import React from 'react';
import { IconName } from '../core/Icon';

export interface SidebarItem {
  label: string;
  href?: string;
  icon?: IconName;
  /** Trailing meta (date, count). */
  meta?: React.ReactNode;
  active?: boolean;
}
export interface SidebarSection {
  label?: string;
  count?: number;
  items: SidebarItem[];
}

/**
 * @startingPoint section="Navigation" subtitle="Left explorer sidebar with sections" viewport="300x520"
 */
export interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  sections: SidebarSection[];
  onNavigate?: (item: SidebarItem, e: React.MouseEvent) => void;
}

/** Left explorer sidebar — grouped, with active state + trailing meta. */
export function SidebarNav(props: SidebarNavProps): JSX.Element;
