import { useCallback, useEffect, useRef, useState } from "react";

export function useStopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const startRef = useRef<number | null>(null);
  const accumulatedRef = useRef(0);
  const rafRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    if (startRef.current !== null) {
      setElapsedMs(accumulatedRef.current + (Date.now() - startRef.current));
    }
  }, []);

  useEffect(() => {
    if (running) {
      rafRef.current = setInterval(tick, 100);
    } else if (rafRef.current) {
      clearInterval(rafRef.current);
      rafRef.current = null;
    }
    return () => {
      if (rafRef.current) clearInterval(rafRef.current);
    };
  }, [running, tick]);

  const start = useCallback(() => {
    startRef.current = Date.now();
    setRunning(true);
  }, []);

  const stop = useCallback(() => {
    if (startRef.current !== null) {
      accumulatedRef.current += Date.now() - startRef.current;
      setElapsedMs(accumulatedRef.current);
    }
    startRef.current = null;
    setRunning(false);
  }, []);

  const reset = useCallback(() => {
    accumulatedRef.current = 0;
    startRef.current = null;
    setElapsedMs(0);
    setRunning(false);
  }, []);

  return { elapsedMs, running, start, stop, reset, elapsedSec: elapsedMs / 1000 };
}

export function useCountdown(durationSec: number, onComplete?: () => void) {
  const [remainingMs, setRemainingMs] = useState(durationSec * 1000);
  const [running, setRunning] = useState(false);
  const endRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        if (endRef.current !== null) {
          const remaining = Math.max(0, endRef.current - Date.now());
          setRemainingMs(remaining);
          if (remaining <= 0 && !completedRef.current) {
            completedRef.current = true;
            setRunning(false);
            onComplete?.();
          }
        }
      }, 100);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const start = useCallback(() => {
    completedRef.current = false;
    endRef.current = Date.now() + remainingMs;
    setRunning(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingMs]);

  const reset = useCallback(() => {
    completedRef.current = false;
    endRef.current = null;
    setRemainingMs(durationSec * 1000);
    setRunning(false);
  }, [durationSec]);

  return { remainingMs, remainingSec: remainingMs / 1000, running, start, reset };
}
