import { ResultAsync, errAsync } from 'neverthrow';

export type ClipboardError =
  { readonly kind: 'unavailable' } | { readonly kind: 'rejected'; readonly cause: unknown };

/** Write text to the clipboard. Never throws: failures come back as a typed `Err`. */
export function copyText(text: string): ResultAsync<void, ClipboardError> {
  if (typeof navigator === 'undefined' || !('clipboard' in navigator)) {
    return errAsync({ kind: 'unavailable' });
  }
  return ResultAsync.fromPromise(navigator.clipboard.writeText(text), (cause): ClipboardError => ({
    kind: 'rejected',
    cause,
  }));
}
