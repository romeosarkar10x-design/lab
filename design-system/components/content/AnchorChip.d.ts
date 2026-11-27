import React from 'react';

export interface AnchorChipProps extends React.HTMLAttributes<HTMLDivElement> {
  kind?: 'lines' | 'text' | 'block' | 'heading' | 'row' | 'figure';
  /** e.g. "rope.ts · L8–L11" or "§ why a rope?". */
  label: React.ReactNode;
  /** Quoted excerpt (code lines render monospace). */
  quote?: string;
  /** Jump to the anchored spot. */
  onClick?: (e: React.SyntheticEvent) => void;
  /** Show a remove button (composer use). */
  onRemove?: () => void;
}

/** Reference to a spot in a post (code lines, highlight, block, heading, table row). */
export function AnchorChip(props: AnchorChipProps): JSX.Element;
