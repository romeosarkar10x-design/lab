import { joinOrder } from './JoinOrder.tsx';
import type { ExperimentRegistry } from './kit.ts';
import { leafSize } from './LeafSize.tsx';
import { liveDiff } from './LiveDiff.tsx';
import { particles } from './Particles.tsx';
import { probing } from './Probing.tsx';

/** Exhaustive: a missing experiment is a type error. */
export const EXPERIMENT_CONTENT: ExperimentRegistry = {
  'leaf-size': leafSize,
  particles,
  probing,
  'join-order': joinOrder,
  'live-diff': liveDiff,
};
