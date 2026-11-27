import type { TaskItem } from '@romeosarkar10x-lab/ui';
import type { ComponentType } from 'react';

import type { ExperimentSlug } from '../data/content.ts';

export interface ExperimentDef {
  /** The interactive part: sliders, canvas, editors… */
  readonly Rig: ComponentType;
  /** What i learned (prose under the rig). */
  readonly Findings: ComponentType;
  /** Lab log, rendered as a task list. */
  readonly log: readonly TaskItem[];
}

export type ExperimentRegistry = Readonly<Record<ExperimentSlug, ExperimentDef>>;

/** Deterministic PRNG (mulberry32) so simulations give the same numbers every run. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
