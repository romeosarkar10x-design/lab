import React from 'react';
import { Icon } from '../core/Icon';

const CSS = `
.r10-tree{font-family:var(--font-sans);}
.r10-tree ul{list-style:none;margin:0;padding:0;}
.r10-tree__children{margin-left:15px;padding-left:8px;border-left:1px solid var(--border);}
.r10-tree__row{display:flex;align-items:center;gap:6px;padding:5px 8px 5px 6px;border-radius:var(--radius-sm);
  cursor:pointer;color:var(--text-muted);position:relative;
  transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease);}
.r10-tree__row:hover{background:var(--surface-sunken);color:var(--text);}
.r10-tree__row.is-active{background:var(--accent-wash);color:var(--text);font-weight:500;}
.r10-tree__row.is-active::before{content:"";position:absolute;left:-9px;top:5px;bottom:5px;width:2.5px;
  background:var(--accent);border-radius:2px;}
.r10-tree__caret{flex:none;width:16px;height:16px;display:inline-flex;align-items:center;justify-content:center;
  border:none;background:none;color:var(--text-faint);cursor:pointer;padding:0;border-radius:var(--radius-xs);}
.r10-tree__caret:hover{color:var(--text);background:var(--surface-inset);}
.r10-tree__caret .r10-icon{transition:transform var(--dur-2) var(--ease);}
.r10-tree__caret--leaf{cursor:default;}
.r10-tree__caret--leaf .dot{width:4px;height:4px;border-radius:999px;background:var(--text-faint);opacity:.55;}
.r10-tree__icon{flex:none;color:var(--text-faint);display:inline-flex;}
.r10-tree__row:hover .r10-tree__icon,.r10-tree__row.is-active .r10-tree__icon{color:var(--accent-fg);}
.r10-tree__label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  font-size:13.5px;line-height:1.35;color:inherit;text-decoration:none;}
.r10-tree__meta{flex:none;font-family:var(--font-mono);font-size:10px;color:var(--text-faint);}
.r10-tree__more{flex:none;display:inline-flex;align-items:center;gap:1px;font-family:var(--font-mono);font-size:10px;
  font-weight:600;color:var(--accent-fg);background:var(--accent-wash);border-radius:var(--radius-full);
  padding:1px 4px 1px 7px;}
.r10-tree__more .r10-icon{margin-right:-1px;}
`;
if (typeof document !== 'undefined' && !document.getElementById('r10-tree-css')) {
  const s = document.createElement('style'); s.id = 'r10-tree-css'; s.textContent = CSS; document.head.appendChild(s);
}

/** Seed the expanded set: every node with defaultOpen, plus the ancestors of activeId. */
function collectExpanded(items, activeId, acc, ancestors) {
  for (const n of items) {
    if (n.defaultOpen) acc.add(n.id);
    if (n.id === activeId) { ancestors.forEach((a) => acc.add(a)); return true; }
    if (n.children && collectExpanded(n.children, activeId, acc, ancestors.concat(n.id))) {
      ancestors.forEach((a) => acc.add(a)); acc.add(n.id); return true;
    }
  }
  return false;
}

function TreeNode({ node, level, maxDepth, expanded, onToggle, activeId, onNavigate }) {
  const hasChildren = !!(node.children && node.children.length);
  const atCap = level >= maxDepth;
  const expandable = hasChildren && !atCap;     // can open inline
  const cappedParent = hasChildren && atCap;    // deeper hierarchy exists, shown as heading only
  const isOpen = expandable && expanded.has(node.id);
  const isActive = activeId === node.id;

  const onRowClick = (e) => {
    if (expandable) { e.preventDefault(); onToggle(node.id); }
    else if (onNavigate) { e.preventDefault(); onNavigate(node); }
  };

  return (
    <li>
      <div
        className={['r10-tree__row', isActive && 'is-active', cappedParent && 'is-capped'].filter(Boolean).join(' ')}
        onClick={onRowClick}
        role={expandable ? 'button' : undefined}
        aria-expanded={expandable ? isOpen : undefined}
        aria-current={isActive ? 'page' : undefined}
      >
        {expandable ? (
          <button className="r10-tree__caret" type="button" aria-label={isOpen ? 'Collapse' : 'Expand'}
            onClick={(e) => { e.stopPropagation(); onToggle(node.id); }}>
            <Icon name="chevron-right" size={13} style={{ transform: isOpen ? 'rotate(90deg)' : 'none' }} />
          </button>
        ) : (
          <span className="r10-tree__caret r10-tree__caret--leaf" aria-hidden="true">
            {!hasChildren && <span className="dot" />}
          </span>
        )}
        <span className="r10-tree__icon">
          <Icon name={node.icon || (hasChildren ? 'folder' : 'file-text')} size={14} />
        </span>
        <a className="r10-tree__label" href={node.href || '#'} onClick={(e) => { if (expandable) e.preventDefault(); }}>{node.label}</a>
        {node.meta != null && <span className="r10-tree__meta">{node.meta}</span>}
        {cappedParent && (
          <span className="r10-tree__more" title={node.children.length + ' more inside'}>
            {node.children.length}<Icon name="chevron-right" size={11} />
          </span>
        )}
      </div>
      {isOpen && (
        <ul className="r10-tree__children">
          {node.children.map((c) => (
            <TreeNode key={c.id} node={c} level={level + 1} maxDepth={maxDepth}
              expanded={expanded} onToggle={onToggle} activeId={activeId} onNavigate={onNavigate} />
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Hierarchical (tree) sidebar nav. Renders up to `maxDepth` levels; nodes deeper
 * than that collapse into their depth-`maxDepth` parent (heading + a count of
 * what's inside). Active node's ancestors auto-expand.
 */
export function TreeNav({ items = [], maxDepth = 3, activeId, onNavigate, className = '', ...rest }) {
  const [expanded, setExpanded] = React.useState(() => {
    const s = new Set(); collectExpanded(items, activeId, s, []); return s;
  });
  const onToggle = (id) => setExpanded((prev) => {
    const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n;
  });
  return (
    <nav className={['r10-tree', className].filter(Boolean).join(' ')} {...rest}>
      <ul className="r10-tree__root">
        {items.map((n) => (
          <TreeNode key={n.id} node={n} level={1} maxDepth={maxDepth}
            expanded={expanded} onToggle={onToggle} activeId={activeId} onNavigate={onNavigate} />
        ))}
      </ul>
    </nav>
  );
}
