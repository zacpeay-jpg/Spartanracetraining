"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDuration } from "@/lib/units";
import { haversineMiles } from "@/lib/geo";

export function RunTimer({ onSave }: { onSave: (seconds: number, miles: number) => void | Promise<void> }) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [miles, setMiles] = useState(0);
  const [gpsActive, setGpsActive] = useState(false);
  const [saving, setSaving] = useState(false);

  const startRef = useRef(0);
  const rafRef = useRef(0);
  const watchIdRef = useRef<number | null>(null);
  const lastPosRef = useRef<{ lat: number; lng: number } | null>(null);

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

  useEffect(() => {
    if (!running || typeof navigator === "undefined" || !navigator.geolocation) return;
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setGpsActive(true);
        const { latitude, longitude } = pos.coords;
        if (lastPosRef.current) {
          const delta = haversineMiles(lastPosRef.current.lat, lastPosRef.current.lng, latitude, longitude);
          if (delta > 0.0005) {
            setMiles((m) => m + delta);
            lastPosRef.current = { lat: latitude, lng: longitude };
          }
        } else {
          lastPosRef.current = { lat: latitude, lng: longitude };
        }
      },
      () => setGpsActive(false),
      { enableHighAccuracy: true }
    );
    return () => {
      if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current);
    };
  }, [running]);

  const seconds = Math.floor(elapsedMs / 1000);

  async function handleSave() {
    setSaving(true);
    try {
      await onSave(seconds, Math.round(miles * 100) / 100);
      setElapsedMs(0);
      setMiles(0);
      setRunning(false);
      lastPosRef.current = null;
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-card border border-border bg-bg-card p-5 text-center">
      <div className="font-display text-5xl tabular-nums text-ink">{formatDuration(seconds)}</div>
      <div className="mt-1 text-ink-dim">
        {miles.toFixed(2)} mi {gpsActive ? <span className="text-success">· GPS</span> : null}
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {!running ? (
          <Button onClick={() => setRunning(true)}>{elapsedMs > 0 ? "Resume" : "Start"}</Button>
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
            setMiles(0);
            lastPosRef.current = null;
          }}
        >
          Reset
        </Button>
        <Button variant="secondary" onClick={handleSave} disabled={seconds === 0 || saving}>
          {saving ? "Saving..." : "Save Run"}
        </Button>
      </div>
    </div>
  );
}
