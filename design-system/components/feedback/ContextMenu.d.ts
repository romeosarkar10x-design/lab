import React from 'react';

export type ContextMenuItem =
  | { label: React.ReactNode; icon?: string; shortcut?: string; hint?: string; disabled?: boolean; onSelect?: () => void }
  | { heading: string }
  | 'divider';

export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Viewport coordinates (e.clientX / e.clientY). Clamped to stay on screen. */
  x: number;
  y: number;
  items: ContextMenuItem[];
  /** Header describing what was right-clicked, e.g. {icon:'code', label:'rope.ts · L8–L11', quote:'…'}. */
  context?: { icon?: string; label: React.ReactNode; quote?: string };
  footer?: React.ReactNode;
  onClose?: () => void;
}

/** Custom right-click menu with context header, groups, shortcuts and keyboard navigation. */
export function ContextMenu(props: ContextMenuProps): JSX.Element;
