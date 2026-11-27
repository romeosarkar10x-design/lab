import React from 'react';

export interface PlaygroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Initial source (single-language mode). */
  code?: string;
  /** 'js' | 'ts'. TS is type-stripped before running. */
  lang?: 'js' | 'ts';
  /** Multi-language mode: { ts: '…', js: '…' } shows a language switch. */
  languages?: Record<string, string>;
  title?: string;
  autoRun?: boolean;
}

/** Editable, runnable JavaScript/TypeScript snippet; console output is captured below. */
export function Playground(props: PlaygroundProps): JSX.Element;
export function stripTypes(src: string): string;
