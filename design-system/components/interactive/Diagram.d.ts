import React from 'react';

export interface DiagramNode { id: string; label: string; sub?: string; x: number; y: number; tone?: 'default' | 'accent' | 'muted'; shape?: 'box' | 'pill'; }
export interface DiagramEdge { from: string; to: string; label?: string; dashed?: boolean; dir?: 'forward' | 'none'; }

export interface DiagramProps extends React.HTMLAttributes<HTMLDivElement> {
  nodes: DiagramNode[];
  edges?: DiagramEdge[];
  colW?: number;
  rowH?: number;
  nodeH?: number;
  /** Small caption in the corner. Pass null to hide. */
  hint?: string | null;
}

/** Grid-placed node/edge diagram; hover a node to trace its connections. */
export function Diagram(props: DiagramProps): JSX.Element;
