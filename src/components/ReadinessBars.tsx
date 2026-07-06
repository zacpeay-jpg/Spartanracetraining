import { AXIS_LABELS } from "@/data/axes";
import type { ReadinessRow } from "@/lib/readiness";

export function ReadinessBars({ rows }: { rows: ReadinessRow[] }) {
  return (
    <div className="space-y-4">
      {rows.map((row) => (
        <div key={row.axis}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="text-ink">{AXIS_LABELS[row.axis]}</span>
            <span className={row.behindPace ? "text-warning" : "text-success"}>{row.current}</span>
          </div>
          <div className="relative h-3 w-full rounded-full bg-bg-card-alt">
            <div
              className="h-3 rounded-full bg-accent"
              style={{ width: `${Math.min(100, row.current)}%` }}
            />
            <div
              className="absolute top-[-3px] h-[18px] w-0.5 bg-white"
              style={{ left: `${Math.min(100, row.onTrack)}%` }}
              title="Where you should be today"
            />
            <div
              className="absolute top-[-3px] h-[18px] w-0.5 border-l-2 border-dashed border-accent-dim"
              style={{ left: `${row.threshold}%` }}
              title="Race-ready threshold"
            />
          </div>
        </div>
      ))}
      <div className="flex gap-4 text-xs text-ink-faint">
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-white" /> On-track today
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-0.5 border-l-2 border-dashed border-accent-dim" /> Race-ready (70)
        </span>
      </div>
    </div>
  );
}
