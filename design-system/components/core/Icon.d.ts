import React from 'react';

export type IconName =
  | 'search' | 'sun' | 'moon' | 'maximize' | 'minimize' | 'github' | 'copy'
  | 'check' | 'check-circle' | 'x' | 'chevron-right' | 'chevron-down'
  | 'chevron-left' | 'chevrons-up-down' | 'arrow-right' | 'arrow-left'
  | 'arrow-up-right' | 'hash' | 'link' | 'terminal' | 'menu' | 'info'
  | 'alert-triangle' | 'alert-circle' | 'lightbulb' | 'book-open' | 'folder'
  | 'file-text' | 'clock' | 'calendar' | 'tag' | 'message-square'
  | 'external-link' | 'command' | 'corner-down-left' | 'rss' | 'zap'
  | 'git-commit' | 'git-branch' | 'star' | 'play' | 'rocket' | 'help'
  | 'thumb-up' | 'thumb-down' | 'mood-smile' | 'confetti' | 'mood-confused'
  | 'heart' | 'eye';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /** Icon name from the inlined registry (Tabler geometry; maps to react-icons/tb). */
  name: IconName;
  /** Pixel size (width = height). Default 18. */
  size?: number;
  /** Stroke width. Default 2. */
  strokeWidth?: number;
  /** Accessible label; when set the icon is exposed to AT, otherwise hidden. */
  title?: string;
}

/** Stroke icon (Tabler geometry, react-icons/tb) that inherits `currentColor`. */
export function Icon(props: IconProps): JSX.Element;

export declare const ICONS: Record<IconName, string>;
