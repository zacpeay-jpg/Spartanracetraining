"use client";

import { useMemo, useState } from "react";
import { useUser, useRuns, revalidateAll } from "@/lib/hooks";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";
import { Card } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import { RunTimer } from "@/components/RunTimer";
import { ManualRunForm } from "@/components/ManualRunForm";
import { RunChart } from "@/components/RunChart";
import { computePersonalRecords, newPRBadges } from "@/lib/runStats";
import { formatDuration, formatPace, paceSecPerMile } from "@/lib/units";
import { formatDate } from "@/lib/date";

export default function RunPage() {
  const { notify } = useToast();
  const user = useUser();
  const { data: runs = [], isLoading, mutate } = useRuns(user?.id);
  const [showManual, setShowManual] = useState(false);

  const prs = useMemo(() => computePersonalRecords(runs), [runs]);

  async function saveRun(seconds: number, miles: number) {
    if (!user) return;
    const optimisticId = `optimistic-${Date.now()}`;
    const optimisticRun = { id: optimisticId, user_id: user.id, date: new Date().toISOString(), seconds, miles };
    await mutate([optimisticRun, ...runs], { revalidate: false });

    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("runs")
        .insert({ user_id: user.id, seconds, miles })
        .select()
        .single();
      if (error) throw error;

      const badges = newPRBadges(runs, data);
      await revalidateAll(user.id);
      await mutate();
      notify(badges.length > 0 ? `New PR: ${badges.join(", ")}!` : "Run saved.", "success");
    } catch (err) {
      await mutate();
      notify(err instanceof Error ? err.message : "Couldn't save that run.", "error");
    }
  }

  if (!user || isLoading) {
    return (
      <main className="px-5 pt-6">
        <div className="h-40 animate-pulse rounded-card bg-bg-card" />
      </main>
    );
  }

  return (
    <main className="px-5 pt-6 pb-4">
      <div className="text-xs uppercase tracking-wide text-accent">Run</div>
      <h1 className="mt-1 font-display text-2xl font-bold text-ink">Track a Run</h1>

      <div className="mt-4">
        <RunTimer onSave={saveRun} />
      </div>

      <button
        className="mt-3 w-full text-center text-sm text-ink-dim underline"
        onClick={() => setShowManual((s) => !s)}
      >
        {showManual ? "Hide manual entry" : "Log a run manually instead"}
      </button>
      {showManual ? (
        <div className="mt-3">
          <ManualRunForm onSave={saveRun} />
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <StatTile label="Longest Run" value={prs.longestRun ? `${prs.longestRun.miles.toFixed(2)} mi` : "—"} accent />
        <StatTile label="Best Mile" value={prs.fastestMile ? formatDuration(prs.fastestMile.seconds) : "—"} />
        <StatTile label="Best 5K" value={prs.fastest5k ? formatDuration(prs.fastest5k.seconds) : "—"} />
        <StatTile label="Best 10K" value={prs.fastest10k ? formatDuration(prs.fastest10k.seconds) : "—"} />
      </div>

      <div className="mt-5">
        <RunChart runs={runs} />
      </div>

      <div className="mt-5">
        <div className="mb-2 text-xs uppercase tracking-wide text-ink-dim">History</div>
        {runs.length === 0 ? (
          <p className="text-sm text-ink-faint">No runs logged yet. Start the timer above or log one manually.</p>
        ) : (
          <div className="space-y-2">
            {runs.map((r) => (
              <Card key={r.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="text-ink">{formatDate(r.date)}</div>
                  <div className="text-sm text-ink-dim">{r.miles.toFixed(2)} mi · {formatDuration(r.seconds)}</div>
                </div>
                <div className="text-sm text-ink-faint">{formatPace(paceSecPerMile(r.miles, r.seconds))} /mi</div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
