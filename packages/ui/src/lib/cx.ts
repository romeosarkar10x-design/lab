/** A class-name fragment. Falsy values are dropped, so `cond && 'cls'` works. */
export type ClassValue = string | false | null | undefined | 0;

/** Join class-name fragments, skipping falsy ones. */
export function cx(...parts: readonly ClassValue[]): string {
  return parts.filter((p): p is string => typeof p === 'string' && p.length > 0).join(' ');
}
