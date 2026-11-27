import { useCallback, useState } from 'react';

/**
 * Controlled-or-uncontrolled state. When `value` is defined the parent owns it;
 * otherwise internal state starts at `defaultValue`. `onChange` fires either way.
 */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T | (() => T),
  onChange?: (next: T) => void,
): readonly [current: T, set: (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(() => next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [controlled ? value : inner, set] as const;
}
