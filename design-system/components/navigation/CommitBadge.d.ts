import React from 'react';

export interface CommitBadgeProps extends React.HTMLAttributes<HTMLElement> {
  /** Release/version label, e.g. "v2.3.1". */
  version?: string;
  /** Short commit SHA, e.g. "4a9f2c1". */
  sha?: string;
  /** Build status — shows a status dot. */
  status?: 'ok' | 'building' | 'failed';
  /** Link target (e.g. the commit on GitHub). */
  href?: string;
}

/** Version + commit-SHA chip with optional build status, for the header. */
export function CommitBadge(props: CommitBadgeProps): JSX.Element;
