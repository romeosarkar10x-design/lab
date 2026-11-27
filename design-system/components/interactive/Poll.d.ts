import React from 'react';

export interface PollOption { label: React.ReactNode; votes?: number; }

export interface PollProps extends React.HTMLAttributes<HTMLDivElement> {
  question: React.ReactNode;
  options: PollOption[];
  /** Allow multiple selections. */
  multi?: boolean;
  /** Footer note, e.g. "closes in 3 days". */
  closes?: string;
  /** Tighter, sunken variant for use inside comments. */
  compact?: boolean;
  defaultVote?: number | number[];
  onVote?: (indices: number[]) => void;
}

/** Reader poll for posts and comments; results reveal after voting. */
export function Poll(props: PollProps): JSX.Element;
