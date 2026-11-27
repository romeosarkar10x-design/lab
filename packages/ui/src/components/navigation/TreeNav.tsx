import { useState, type ComponentProps, type ReactNode } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon, type IconName } from '../core/Icon.tsx';
import './TreeNav.css';

export interface TreeNode {
  /** Stable unique id (used for active + expand state). */
  readonly id: string;
  readonly label: string;
  readonly icon?: IconName | undefined;
  readonly href?: string | undefined;
  /** Trailing meta (count, status). */
  readonly meta?: ReactNode | undefined;
  /** Expanded on first render. */
  readonly defaultOpen?: boolean | undefined;
  /** Children — nest arbitrarily deep; only `maxDepth` levels render. */
  readonly children?: readonly TreeNode[] | undefined;
}

export interface TreeNavProps extends Omit<ComponentProps<'nav'>, 'children'> {
  readonly items: readonly TreeNode[];
  /**
   * Levels rendered as an expandable tree. Default 3. A node deeper than this
   * collapses into its depth-`maxDepth` ancestor, which shows only its heading
   * plus a count of what's inside.
   */
  readonly maxDepth?: number;
  /** Currently-open node id — highlighted; its ancestors auto-expand. */
  readonly activeId?: string;
  /** Called for leaf (non-expandable) nodes; the link is not followed when provided. */
  readonly onNavigate?: (node: TreeNode) => void;
}

/** Initial expanded set: every `defaultOpen` node plus all ancestors of `activeId`. Pure. */
export function initialExpanded(
  items: readonly TreeNode[],
  activeId: string | undefined,
): ReadonlySet<string> {
  const acc = new Set<string>();
  const walk = (nodes: readonly TreeNode[], ancestors: readonly string[]): boolean => {
    for (const n of nodes) {
      if (n.defaultOpen === true) acc.add(n.id);
      if (
        n.id === activeId ||
        (n.children !== undefined && walk(n.children, [...ancestors, n.id]))
      ) {
        for (const a of ancestors) acc.add(a);
        if (n.id !== activeId) acc.add(n.id);
        return true;
      }
    }
    return false;
  };
  walk(items, []);
  return acc;
}

interface TreeItemProps {
  readonly node: TreeNode;
  readonly level: number;
  readonly maxDepth: number;
  readonly expanded: ReadonlySet<string>;
  readonly onToggle: (id: string) => void;
  readonly activeId: string | undefined;
  readonly onNavigate: ((node: TreeNode) => void) | undefined;
}

function TreeItem({
  node,
  level,
  maxDepth,
  expanded,
  onToggle,
  activeId,
  onNavigate,
}: TreeItemProps) {
  const kids = node.children ?? [];
  const hasChildren = kids.length > 0;
  const expandable = hasChildren && level < maxDepth;
  const capped = hasChildren && !expandable;
  const isOpen = expandable && expanded.has(node.id);
  const isActive = activeId === node.id;
  const toggle = () => {
    onToggle(node.id);
  };

  return (
    <li>
      <div className={cx('r10-tree__row', isActive && 'is-active', capped && 'is-capped')}>
        {expandable ? (
          <button
            className="r10-tree__caret"
            type="button"
            aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${node.label}`}
            aria-expanded={isOpen}
            onClick={toggle}
          >
            <Icon
              name="chevron-right"
              size={13}
              style={{ transform: isOpen ? 'rotate(90deg)' : 'none' }}
            />
          </button>
        ) : (
          <span className="r10-tree__caret r10-tree__caret--leaf" aria-hidden="true">
            {!hasChildren && <span className="dot" />}
          </span>
        )}
        <span className="r10-tree__icon">
          <Icon name={node.icon ?? (hasChildren ? 'folder' : 'file-text')} size={14} />
        </span>
        {expandable ? (
          <button type="button" className="r10-tree__label" aria-expanded={isOpen} onClick={toggle}>
            {node.label}
          </button>
        ) : (
          <a
            className="r10-tree__label"
            href={node.href ?? '#'}
            {...(isActive ? { 'aria-current': 'page' } : {})}
            {...(onNavigate === undefined
              ? {}
              : {
                  onClick: (e) => {
                    e.preventDefault();
                    onNavigate(node);
                  },
                })}
          >
            {node.label}
          </a>
        )}
        {node.meta !== undefined && <span className="r10-tree__meta">{node.meta}</span>}
        {capped && (
          <span className="r10-tree__more" title={`${String(kids.length)} more inside`}>
            {kids.length}
            <Icon name="chevron-right" size={11} />
          </span>
        )}
      </div>
      {isOpen && (
        <ul className="r10-tree__children">
          {kids.map((c) => (
            <TreeItem
              key={c.id}
              node={c}
              level={level + 1}
              maxDepth={maxDepth}
              expanded={expanded}
              onToggle={onToggle}
              activeId={activeId}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Hierarchical (tree) sidebar nav. Renders up to `maxDepth` levels; deeper nodes
 * collapse into their depth-`maxDepth` parent. Active node's ancestors auto-expand.
 */
export function TreeNav({
  items,
  maxDepth = 3,
  activeId,
  onNavigate,
  className,
  ...rest
}: TreeNavProps) {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() =>
    initialExpanded(items, activeId),
  );
  const onToggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  };
  return (
    <nav className={cx('r10-tree', className)} {...rest}>
      <ul className="r10-tree__root">
        {items.map((n) => (
          <TreeItem
            key={n.id}
            node={n}
            level={1}
            maxDepth={maxDepth}
            expanded={expanded}
            onToggle={onToggle}
            activeId={activeId}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </nav>
  );
}
