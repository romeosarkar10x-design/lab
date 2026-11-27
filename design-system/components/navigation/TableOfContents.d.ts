import React from 'react';

export interface TocItem {
  /** id of the target heading element. */
  id: string;
  label: string;
  /** Heading level 2 or 3 (indents level 3). Default 2. */
  depth?: number;
}

export interface TableOfContentsProps extends React.HTMLAttributes<HTMLElement> {
  items: TocItem[];
  /** Controlled active id — disables built-in scroll-spy when set. */
  activeId?: string;
  /** Scroll offset (sticky header height). Default 80. */
  offset?: number;
  /** Scroll container (element or selector). Default: window. */
  scrollContainer?: HTMLElement | string;
  title?: string;
  onSelect?: (item: TocItem) => void;
}

/** Right-rail table of contents with scroll-spy highlighting. */
export function TableOfContents(props: TableOfContentsProps): JSX.Element;
