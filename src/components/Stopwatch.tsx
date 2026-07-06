"use client";

import { useEffect, useRef, useState } from "react";
import { formatDuration } from "@/lib/units";
import { Button } from "@/components/ui/Button";

export function Stopwatch({ onCommit }: { onCommit: (seconds: number) => void }) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const startRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now() - elapsedMs;
    function tick() {
      setElapsedMs(performance.now() - startRef.current);
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const seconds = Math.floor(elapsedMs / 1000);

  return (
    <div className="rounded-card border border-border bg-bg-card-alt p-4 text-center">
      <div className="font-display text-4xl tabular-nums text-ink">{formatDuration(seconds)}</div>
      <div className="mt-3 flex justify-center gap-2">
        {!running ? (
          <Button variant="secondary" onClick={() => setRunning(true)}>
            {elapsedMs > 0 ? "Resume" : "Start"}
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => setRunning(false)}>
            Pause
          </Button>
        )}
        <Button
          variant="ghost"
          onClick={() => {
            setRunning(false);
            setElapsedMs(0);
          }}
        >
          Reset
        </Button>
        <Button onClick={() => onCommit(seconds)} disabled={seconds === 0}>
          Use This Time
        </Button>
      </div>
    </div>
  );
}
