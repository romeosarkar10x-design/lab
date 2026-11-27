import React from 'react';

export interface CodeTab { label: string; code: string; lang?: string; filename?: string; highlightLines?: number[]; }

export interface CodeTabsProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs: CodeTab[];
  /** Sync the chosen language across all CodeTabs on the page (+ remember it). Default true. */
  sync?: boolean;
  defaultIndex?: number;
  /** Extra props forwarded to the inner CodeBlock (e.g. selectable). */
  codeProps?: Record<string, unknown>;
}

/** One snippet in several languages, tabbed. */
export function CodeTabs(props: CodeTabsProps): JSX.Element;
