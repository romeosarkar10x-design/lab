import { cssVar, type Token } from '@romeosarkar10x-lab/ui';
import type { CSSProperties, ReactNode } from 'react';

const label: CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 11,
  color: 'var(--text-muted)',
};

export function Grid({
  children,
  min = 150,
}: {
  readonly children: ReactNode;
  readonly min?: number;
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fill, minmax(${String(min)}px, 1fr))`,
        gap: 12,
      }}
    >
      {children}
    </div>
  );
}

export function Section({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 className="mono-label" style={{ marginBottom: 12 }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A labelled sample whose `preview` style is driven by a typed token. */
export function Sample({
  token,
  preview,
  children,
}: {
  readonly token: Token;
  readonly preview: CSSProperties;
  readonly children?: ReactNode;
}) {
  return (
    <figure style={{ margin: 0, display: 'grid', gap: 6 }}>
      <div
        style={{
          minHeight: 56,
          borderRadius: 'var(--radius)',
          border: '1px solid var(--border-subtle)',
          ...preview,
        }}
      >
        {children}
      </div>
      <figcaption style={label}>--{token}</figcaption>
      <code style={{ ...label, fontSize: 10 }}>{cssVar(token)}</code>
    </figure>
  );
}
