import React from 'react';

export type TerminalStep = { cmd: string } | { out: string; tone?: 'ok' | 'err' | 'dim'; delay?: number };

export interface TerminalReplayProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: TerminalStep[];
  title?: string;
  prompt?: string;
  /** Min body height in px (keeps layout stable while replaying). */
  height?: number;
  /** Start when scrolled into view. Default true. */
  autoPlay?: boolean;
}

/** Recorded terminal session that types itself out; play/pause, restart, 1×/2×/4× speed. */
export function TerminalReplay(props: TerminalReplayProps): JSX.Element;
