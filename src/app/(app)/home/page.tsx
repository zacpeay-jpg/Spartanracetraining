"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatTile } from "@/components/ui/StatTile";
import { RadarChart } from "@/components/RadarChart";
import { useUser, useProfile, useStrengthMap, useWorkoutLogs, useRuns, strengthMapFromRow } from "@/lib/hooks";
import { levelInfo } from "@/data/levels";
import { TRACKS, getTemplate } from "@/data/tracks";
import { AXIS_LABELS } from "@/data/axes";
import { STRENGTH_AXES } from "@/types";
import { computeStreak, computeWeekDots, isScheduledWorkoutDoneOn } from "@/lib/streak";
import { logWorkoutCompletion } from "@/lib/workoutActions";
import { daysBetween, todayISODate } from "@/lib/date";
import { createClient } from "@/lib/supabase/client";
import { revalidateAll } from "@/lib/hooks";
import { useToast } from "@/components/Toast";

const WEEKDAY_INITIALS = ["S", "M", "T", "W", "T", "F", "S"];

export default function HomePage() {
  const router = useRouter();
  const { notify } = useToast();
  const user = useUser();
  const { data: profile, isLoading: profileLoading } = useProfile(user?.id);
  const { data: strengthRow } = useStrengthMap(user?.id);
  const { data: workoutLogs = [] } = useWorkoutLogs(user?.id);
  const { data: runLogs = [] } = useRuns(user?.id);

  const today = new Date();
  const todayISO = todayISODate();

  const level = profile?.level ?? 1;
  const info = levelInfo(level);
  const track = TRACKS[level];
  const todaySchedule = track.schedule.find((s) => s.weekday === today.getDay());
  const todayTemplate = todaySchedule?.templateId ? getTemplate(level, todaySchedule.templateId) : null;
  const todayDone = todayTemplate
    ? isScheduledWorkoutDoneOn(todayISO, todayTemplate.id, todayTemplate.name, workoutLogs, runLogs, todayTemplate.type)
    : false;

  const streak = useMemo(() => computeStreak(level, workoutLogs, runLogs), [level, workoutLogs, runLogs]);
  const weekDots = useMemo(() => computeWeekDots(level, workoutLogs, runLogs), [level, workoutLogs, runLogs]);
  const sessionsThisWeek = weekDots.filter((d) => d.status === "done").length;

  const daysToRace = profile ? Math.max(0, daysBetween(todayISO, profile.race_date)) : null;

  const scores = strengthMapFromRow(strengthRow);
  const chartData = STRENGTH_AXES.map((axis) => ({ key: axis, label: AXIS_LABELS[axis], value: scores[axis] }));

  async function markComplete() {
    if (!user || !profile || !todayTemplate) return;
    try {
      const supabase = createClient();
      await logWorkoutCompletion(supabase, user.id, profile.level, todayTemplate, strengthRow);
      await revalidateAll(user.id);
      notify("Workout logged.", "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't save that workout.", "error");
    }
  }

  if (!user || profileLoading || !profile) {
    return (
      <main className="px-5 pt-6">
        <div className="h-40 animate-pulse rounded-card bg-bg-card" />
      </main>
    );
  }

  return (
    <main className="px-5 pt-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide text-accent">
            {profile.name ? `Welcome back, ${profile.name.toUpperCase()}` : "Spartan Trainer"}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink">
            Level {profile.level} · {info.name}
          </h1>
        </div>
        <Link href="/settings" className="p-2 text-2xl text-ink-faint" aria-label="Settings">
          ⚙
        </Link>
      </div>

      {!profile.exam_done ? (
        <Card className="mt-4 border-accent/40 bg-accent-faint">
          <div className="font-medium text-ink">Haven&apos;t taken the Entrance Exam yet?</div>
          <p className="mt-1 text-sm text-ink-dim">
            Take it for a more accurate strength map and placement.
          </p>
          <Button className="mt-3" onClick={() => router.push("/exam?mode=retake")}>
            Take the Exam
          </Button>
        </Card>
      ) : null}

      <Card className="mt-4">
        <div className="text-xs uppercase tracking-wide text-ink-dim">Today</div>
        {todayTemplate ? (
          <>
            <div className="mt-1 text-xl font-semibold text-ink">{todayTemplate.name}</div>
            {todayDone ? (
              <div className="mt-2 text-sm text-success">Completed today ✓</div>
            ) : (
              <Button className="mt-3" onClick={markComplete}>
                Mark Complete
              </Button>
            )}
          </>
        ) : (
          <>
            <div className="mt-1 text-xl font-semibold text-ink">Rest Day</div>
            <p className="mt-1 text-sm text-ink-faint">Recover well. Maybe a light walk or mobility work.</p>
          </>
        )}
      </Card>

      <div className="mt-3 flex gap-3">
        <StatTile label="Days to Race" value={String(daysToRace ?? "—")} accent />
        <StatTile label="Streak" value={`${streak} 🔥`} />
        <StatTile label="This Week" value={`${sessionsThisWeek}`} />
      </div>

      <Card className="mt-3">
        <div className="mb-3 text-xs uppercase tracking-wide text-ink-dim">This Week</div>
        <div className="flex justify-between">
          {weekDots.map((dot, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span className="text-xs text-ink-faint">{WEEKDAY_INITIALS[dot.weekday]}</span>
              <div
                className={`h-5 w-5 rounded-full ${
                  dot.status === "done"
                    ? "bg-success"
                    : dot.status === "rest"
                    ? "bg-iron"
                    : dot.status === "missed"
                    ? "bg-danger/60"
                    : dot.status === "today-pending"
                    ? "border-2 border-accent"
                    : "border border-border"
                }`}
              />
            </div>
          ))}
        </div>
      </Card>

      <Link href="/progress">
        <Card className="mt-3 flex flex-col items-center">
          <div className="mb-2 self-start text-xs uppercase tracking-wide text-ink-dim">Strength Map</div>
          <RadarChart data={chartData} size={160} />
        </Card>
      </Link>
    </main>
  );
}
