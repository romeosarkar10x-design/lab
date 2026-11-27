import type { ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon } from '../core/Icon.tsx';
import './CommitBadge.css';

export type BuildStatus = 'ok' | 'building' | 'failed';

export interface CommitBadgeProps extends Omit<ComponentProps<'a'>, 'children' | 'ref'> {
  /** Release/version label, e.g. "v2.3.1". */
  readonly version?: string;
  /** Short commit SHA, e.g. "4a9f2c1". */
  readonly sha?: string;
  /** Build status — shows a status dot. */
  readonly status?: BuildStatus;
  /** Link target (e.g. the commit on GitHub). Renders a `<span>` when omitted. */
  readonly href?: string;
}

const STATUS_LABEL = {
  ok: 'build passing',
  building: 'building',
  failed: 'build failed',
} as const satisfies Record<BuildStatus, string>;

/** Version + commit-SHA chip with optional build status, for the header. */
export function CommitBadge({ version, sha, status, href, className, ...rest }: CommitBadgeProps) {
  const content = (
    <>
      {version !== undefined && (
        <span className="r10-commit__seg r10-commit__seg--ver">{version}</span>
      )}
      {sha !== undefined && (
        <span className="r10-commit__seg r10-commit__seg--sha">
          <Icon name="git-commit" size={13} />
          {sha}
        </span>
      )}
      {status !== undefined && (
        <span className="r10-commit__seg">
          <span
            className={`r10-commit__dot r10-commit__dot--${status}`}
            role="img"
            aria-label={STATUS_LABEL[status]}
          />
        </span>
      )}
    </>
  );
  const title = sha === undefined ? undefined : `commit ${sha}`;
  if (href === undefined) {
    return (
      <span className={cx('r10-commit', className)} title={title}>
        {content}
      </span>
    );
  }
  return (
    <a
      className={cx('r10-commit', 'r10-commit--link', className)}
      href={href}
      title={title}
      {...rest}
    >
      {content}
    </a>
  );
}
