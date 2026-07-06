"use client";

import { useMemo, useState } from "react";
import type { RunRow } from "@/lib/supabase/database.types";
import { formatPace } from "@/lib/units";

export function RunChart({ runs }: { runs: RunRow[] }) {
  const [mode, setMode] = useState<"distance" | "pace">("distance");

  const chronological = useMemo(() => [...runs].reverse().slice(-20), [runs]);

  if (chronological.length < 2) {
    return (
      <div className="flex h-40 items-center justify-center rounded-card border border-border bg-bg-card text-sm text-ink-faint">
        Log a few more runs to see your trend.
      </div>
    );
  }

  const width = 320;
  const height = 140;
  const padding = 24;

  const values = chronological.map((r) => (mode === "distance" ? r.miles : r.seconds / Math.max(r.miles, 0.01)));
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;

  const points = values.map((v, i) => {
    const x = padding + (i / (values.length - 1)) * (width - padding * 2);
    const normalized = mode === "pace" ? (max - v) / range : (v - min) / range; // lower pace (faster) reads higher on chart
    const y = height - padding - normalized * (height - padding * 2);
    return { x, y };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");

  return (
    <div className="rounded-card border border-border bg-bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-xs uppercase tracking-wide text-ink-dim">Trend</div>
        <div className="flex gap-1 rounded-full bg-bg-card-alt p-1">
          {(["distance", "pace"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                mode === m ? "bg-accent text-white" : "text-ink-dim"
              }`}
            >
              {m === "distance" ? "Distance" : "Pace"}
            </button>
          ))}
        </div>
      </div>
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <polyline points={points.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#37342E" strokeWidth={1} opacity={0.4} />
        <path d={path} fill="none" stroke="#D65420" strokeWidth={2.5} />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill="#D65420" />
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-xs text-ink-faint">
        <span>{mode === "distance" ? `${min.toFixed(1)} mi` : formatPace(min)}</span>
        <span>{mode === "distance" ? `${max.toFixed(1)} mi` : formatPace(max)}</span>
      </div>
    </div>
  );
}
