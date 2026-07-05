import type { RunLog, WorkoutLog } from "@/types";
import type { WorkoutTemplate } from "@/data/workouts/types";
import { todayISODate } from "@/lib/date";

export function isTemplateDoneOn(
  dateISO: string,
  template: WorkoutTemplate,
  workoutLogs: WorkoutLog[],
  runLogs: RunLog[]
): boolean {
  const sameDay = (iso: string) => todayISODate(new Date(iso)) === dateISO;
  const hasWorkoutLog = workoutLogs.some(
    (l) => l.templateId === template.id && l.completed && sameDay(l.dateISO)
  );
  if (hasWorkoutLog) return true;
  if (template.exercises.length === 0 && template.run) {
    return runLogs.some((r) => sameDay(r.dateISO));
  }
  return false;
}

export function isRestDayCompleteToday(): boolean {
  return true;
}

export const todayKey = todayISODate;
