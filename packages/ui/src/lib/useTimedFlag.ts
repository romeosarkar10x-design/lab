import { useCallback, useEffect, useRef, useState } from 'react';

/** A boolean that turns itself off `ms` after each `trigger()`. Timer is cleared on unmount. */
export function useTimedFlag(ms: number): readonly [on: boolean, trigger: () => void] {
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );
  const trigger = useCallback(() => {
    clearTimeout(timer.current);
    setOn(true);
    timer.current = setTimeout(() => {
      setOn(false);
    }, ms);
  }, [ms]);
  return [on, trigger] as const;
}
