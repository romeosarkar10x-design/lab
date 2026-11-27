import React from 'react';
import { IconName } from '../core/Icon';

export interface TreeNode {
  /** Stable unique id (used for active + expand state). */
  id: string;
  label: string;
  icon?: IconName;
  href?: string;
  /** Trailing meta (count, status). */
  meta?: React.ReactNode;
  /** Expanded on first render. */
  defaultOpen?: boolean;
  /** Children — nest arbitrarily deep; only `maxDepth` levels render. */
  children?: TreeNode[];
}

/**
 * @startingPoint section="Navigation" subtitle="Tree sidebar — topics, subtopics, 3-level cap" viewport="300x520"
 */
export interface TreeNavProps extends React.HTMLAttributes<HTMLElement> {
  items: TreeNode[];
  /**
   * Levels rendered as an expandable tree. Default 3. A node deeper than this
   * collapses into its depth-`maxDepth` ancestor, which shows only its heading
   * plus a count of what's inside (navigate into it to see the rest).
   */
  maxDepth?: number;
  /** Currently-open node id — highlighted; its ancestors auto-expand. */
  activeId?: string;
  onNavigate?: (node: TreeNode) => void;
}

/** Hierarchical (tree) left-sidebar navigation with a configurable display-depth cap. */
export function TreeNav(props: TreeNavProps): JSX.Element;
