"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useUser,
  useProfile,
  useStrengthMap,
  useWorkoutLogs,
  useRuns,
  useExamResults,
  strengthMapFromRow,
} from "@/lib/hooks";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatTile } from "@/components/ui/StatTile";
import { RadarChart } from "@/components/RadarChart";
import { ReadinessBars } from "@/components/ReadinessBars";
import { AXIS_LABELS, AXIS_DESCRIPTIONS } from "@/data/axes";
import { STRENGTH_AXES, type StrengthAxis } from "@/types";
import { computeReadiness, straightTalk } from "@/lib/readiness";
import { computeStreak, sessionsInLastDays } from "@/lib/streak";
import { formatDate } from "@/lib/date";

export default function ProgressPage() {
  const router = useRouter();
  const user = useUser();
  const { data: profile, isLoading: profileLoading } = useProfile(user?.id);
  const { data: strengthRow } = useStrengthMap(user?.id);
  const { data: workoutLogs = [] } = useWorkoutLogs(user?.id);
  const { data: runLogs = [] } = useRuns(user?.id);
  const { data: examResults = [] } = useExamResults(user?.id);
  const [activeAxis, setActiveAxis] = useState<StrengthAxis | null>(null);

  const scores = strengthMapFromRow(strengthRow);
  const chartData = STRENGTH_AXES.map((axis) => ({ key: axis, label: AXIS_LABELS[axis], value: scores[axis] }));

  const streak = useMemo(
    () => (profile ? computeStreak(profile.level, workoutLogs, runLogs) : 0),
    [profile, workoutLogs, runLogs]
  );
  const sessions14 = sessionsInLastDays(workoutLogs, runLogs, 14);
  const totalSessions = workoutLogs.length + runLogs.length;

  const readiness = useMemo(
    () => (profile ? computeReadiness(scores, profile.start_date, profile.race_date) : []),
    [profile, scores]
  );
  const axesBehind = readiness.filter((r) => r.behindPace).length;
  const verdict = straightTalk(sessions14, axesBehind);

  if (!user || profileLoading || !profile) {
    return (
      <main className="px-5 pt-6">
        <div className="h-40 animate-pulse rounded-card bg-bg-card" />
      </main>
    );
  }

  return (
    <main className="px-5 pt-6 pb-4">
      <div className="text-xs uppercase tracking-wide text-accent">Progress</div>
      <h1 className="mt-1 font-display text-2xl font-bold text-ink">Strength Map</h1>
      <p className="mt-1 text-sm text-ink-dim">Tap an axis for what feeds it. Dashed outline = Spartan-ready.</p>

      <div className="mt-4 flex justify-center">
        <RadarChart data={chartData} onAxisClick={setActiveAxis} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {STRENGTH_AXES.map((axis) => (
          <button key={axis} onClick={() => setActiveAxis(axis)} className="text-left">
            <Card>
              <div className="text-[10px] uppercase tracking-wide text-ink-dim">{AXIS_LABELS[axis]}</div>
              <div className="mt-1 text-xl font-semibold text-accent">{scores[axis]}</div>
            </Card>
          </button>
        ))}
      </div>

      <div className="mt-5 flex gap-3">
        <StatTile label="Current Streak" value={`${streak} 🔥`} accent />
        <StatTile label="Total Sessions" value={String(totalSessions)} />
      </div>

      <Card
        className={`mt-5 ${
          verdict.tone === "good" ? "border-success/40" : verdict.tone === "warning" ? "border-warning/40" : "border-danger/40"
        }`}
      >
        <div className="text-xs uppercase tracking-wide text-ink-dim">Straight Talk</div>
        <div className="mt-1 text-lg font-semibold text-ink">{verdict.headline}</div>
        <p className="mt-1 text-sm text-ink-dim">{verdict.body}</p>
      </Card>

      <Card className="mt-4">
        <div className="mb-1 text-xs uppercase tracking-wide text-ink-dim">Race Readiness</div>
        <ReadinessBars rows={readiness} />
      </Card>

      <Button
        variant="secondary"
        className="mt-5 w-full"
        onClick={() => router.push("/exam?mode=retake")}
      >
        Retake Placement Test
      </Button>

      {examResults.length > 0 ? (
        <div className="mt-5">
          <div className="mb-2 text-xs uppercase tracking-wide text-ink-dim">Exam History</div>
          <div className="space-y-2">
            {examResults.map((exam) => (
              <Card key={exam.id} className="flex justify-between">
                <span className="text-ink">{formatDate(exam.date)}</span>
                <span className="text-accent">Level {exam.placed_level}</span>
              </Card>
            ))}
          </div>
        </div>
      ) : null}

      {activeAxis ? (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/60"
          onClick={() => setActiveAxis(null)}
        >
          <div
            className="w-full rounded-t-3xl border-t border-border bg-bg-elevated p-6 safe-bottom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xl font-semibold text-ink">{AXIS_LABELS[activeAxis]}</div>
            <div className="mt-1 font-display text-3xl font-bold text-accent">{scores[activeAxis]}</div>
            <p className="mt-3 text-sm text-ink-dim">{AXIS_DESCRIPTIONS[activeAxis]}</p>
            <Button variant="secondary" className="mt-6 w-full" onClick={() => setActiveAxis(null)}>
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
