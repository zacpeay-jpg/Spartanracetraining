"use client";

import { useUser, useProfile, useStrengthMap, useWorkoutLogs, useRuns, revalidateAll } from "@/lib/hooks";
import { TRACKS, getTemplate } from "@/data/tracks";
import { levelInfo } from "@/data/levels";
import { isScheduledWorkoutDoneOn } from "@/lib/streak";
import { todayISODate } from "@/lib/date";
import { logWorkoutCompletion } from "@/lib/workoutActions";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";
import { WorkoutCard } from "@/components/WorkoutCard";

const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function TrainPage() {
  const { notify } = useToast();
  const user = useUser();
  const { data: profile, isLoading } = useProfile(user?.id);
  const { data: strengthRow } = useStrengthMap(user?.id);
  const { data: workoutLogs = [] } = useWorkoutLogs(user?.id);
  const { data: runLogs = [] } = useRuns(user?.id);

  if (!user || isLoading || !profile) {
    return (
      <main className="px-5 pt-6">
        <div className="h-40 animate-pulse rounded-card bg-bg-card" />
      </main>
    );
  }

  const level = profile.level;
  const info = levelInfo(level);
  const track = TRACKS[level];
  const todayISO = todayISODate();
  const todayWeekday = new Date().getDay();

  async function complete(templateId: string) {
    const template = getTemplate(level, templateId);
    if (!template || !user) return;
    try {
      const supabase = createClient();
      await logWorkoutCompletion(supabase, user.id, level, template, strengthRow);
      await revalidateAll(user.id);
      notify(`${template.name} logged.`, "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't save that workout.", "error");
    }
  }

  return (
    <main className="px-5 pt-6">
      <div className="text-xs uppercase tracking-wide text-accent">Train</div>
      <h1 className="mt-1 font-display text-2xl font-bold text-ink">
        Level {level} · {info.name}
      </h1>
      <p className="mt-1 text-sm text-ink-dim">{info.blurb}</p>

      <div className="mt-5 space-y-3">
        {track.schedule.map((day) => {
          const template = day.templateId ? getTemplate(level, day.templateId) : null;
          const isToday = day.weekday === todayWeekday;

          if (!template) {
            return (
              <div
                key={day.weekday}
                className={`rounded-card border border-dashed border-border p-4 text-sm text-ink-faint ${
                  isToday ? "border-accent/50" : ""
                }`}
              >
                <span className="uppercase tracking-wide">{WEEKDAY_NAMES[day.weekday]}</span> — Rest Day
              </div>
            );
          }

          const done = isScheduledWorkoutDoneOn(todayISO, template.id, template.name, workoutLogs, runLogs, template.type);

          return (
            <WorkoutCard
              key={day.weekday}
              template={template}
              done={isToday ? done : workoutLogs.some((l) => l.workout_name === template.name)}
              scheduledLabel={WEEKDAY_NAMES[day.weekday]}
              onComplete={() => complete(template.id)}
            />
          );
        })}
      </div>
    </main>
  );
}
