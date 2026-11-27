import type { ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';

export interface LogoProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Wordmark font-size in px; mark scales with it. Default 22. */
  readonly size?: number;
  /** Show the "romeosarkar10x-lab" wordmark beside the mark. Default true. */
  readonly wordmark?: boolean;
}

/**
 * Flask mark + wordmark lockup. Mark outline uses `currentColor`, so the lockup
 * adapts to light/ink automatically; only the Signal "liquid" is fixed.
 */
export function Logo({ size = 22, wordmark = true, className, style, ...rest }: LogoProps) {
  const mark = Math.round(size * 1.45);
  return (
    <span
      className={cx('r10-logo', className)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(size * 0.42),
        color: 'inherit',
        ...style,
      }}
      {...(wordmark ? {} : { role: 'img', 'aria-label': 'romeosarkar10x-lab' })}
      {...rest}
    >
      <svg
        width={mark}
        height={mark}
        viewBox="0 0 32 32"
        fill="none"
        style={{ flex: 'none' }}
        aria-hidden="true"
      >
        <path
          d="M9.5 20.6 H22.5 L24.4 25.4 Q25.2 27.7 22.3 27.7 H9.7 Q6.8 27.7 7.6 25.4 Z"
          fill="#c4f135"
        />
        <circle cx="13" cy="23.4" r="1.05" fill="#aee015" />
        <circle cx="18.4" cy="24.4" r="0.8" fill="#aee015" />
        <path
          d="M12 4.6 H20 M14 5.2 V12.6 L7.2 25 Q6.4 27.8 9.3 27.8 H22.7 Q25.6 27.8 24.8 25 L18 12.6 V5.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      {wordmark && (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: size,
            letterSpacing: '-0.022em',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          romeosarkar<span style={{ color: 'var(--accent-fg)' }}>10x</span>
          <span style={{ color: 'var(--text-muted)' }}>-lab</span>
        </span>
      )}
    </span>
  );
}
