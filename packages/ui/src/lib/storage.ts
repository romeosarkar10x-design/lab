import { Result } from 'neverthrow';

export interface StorageError {
  readonly kind: 'storage-unavailable';
  readonly cause: unknown;
}

const toError = (cause: unknown): StorageError => ({ kind: 'storage-unavailable', cause });

/** `localStorage.getItem` that never throws (private mode, SSR, sandboxed iframes). */
export const readStorage = Result.fromThrowable(
  (key: string): string | null => window.localStorage.getItem(key),
  toError,
);

/** `localStorage.setItem` that never throws. */
export const writeStorage = Result.fromThrowable((key: string, value: string): void => {
  window.localStorage.setItem(key, value);
}, toError);
