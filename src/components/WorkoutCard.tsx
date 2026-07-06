"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AXIS_LABELS } from "@/data/axes";
import type { WorkoutTemplate } from "@/data/tracks";

export function WorkoutCard({
  template,
  done,
  scheduledLabel,
  onComplete,
}: {
  template: WorkoutTemplate;
  done: boolean;
  scheduledLabel?: string;
  onComplete: () => void | Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleComplete() {
    setSubmitting(true);
    try {
      await onComplete();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card>
      <button className="flex w-full items-center justify-between text-left" onClick={() => setOpen((o) => !o)}>
        <div>
          {scheduledLabel ? <div className="text-xs uppercase tracking-wide text-ink-dim">{scheduledLabel}</div> : null}
          <div className="mt-0.5 text-lg font-semibold text-ink">{template.name}</div>
          <div className="text-xs text-ink-faint">
            {Object.entries(template.axisGains)
              .map(([k]) => AXIS_LABELS[k as keyof typeof AXIS_LABELS])
              .join(" · ")}
          </div>
        </div>
        <span className="text-ink-faint">{open ? "−" : "+"}</span>
      </button>

      {open ? (
        <div className="mt-3 border-t border-border-faint pt-3">
          <div className="text-sm text-ink-dim">
            <span className="font-medium text-ink">Warm-up: </span>
            {template.warmup}
          </div>
          <div className="mt-2 space-y-1.5">
            {template.exercises.map((ex, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-ink">{ex.name}</span>
                <span className="text-ink-dim">{ex.detail}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-3">
        {done ? (
          <div className="text-sm text-success">Completed ✓</div>
        ) : (
          <Button className="w-full" onClick={handleComplete} disabled={submitting}>
            {submitting ? "Saving..." : "Mark Complete"}
          </Button>
        )}
      </div>
    </Card>
  );
}
