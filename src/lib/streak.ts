import type { RunRow, WorkoutLogRow, FitnessLevel } from "@/lib/supabase/database.types";
import { TRACKS, getTemplate } from "@/data/tracks";
import { todayISODate } from "@/lib/date";

function sameDay(iso: string, dateISO: string): boolean {
  return todayISODate(new Date(iso)) === dateISO;
}

export function isScheduledWorkoutDoneOn(
  dateISO: string,
  templateId: string,
  templateName: string,
  workoutLogs: WorkoutLogRow[],
  runLogs: RunRow[],
  workoutType: "run" | "strength" | "circuit"
): boolean {
  const hasLog = workoutLogs.some((l) => l.workout_name === templateName && sameDay(l.date, dateISO));
  if (hasLog) return true;
  if (workoutType === "run") {
    return runLogs.some((r) => sameDay(r.date, dateISO));
  }
  return false;
}

export function computeStreak(
  level: FitnessLevel,
  workoutLogs: WorkoutLogRow[],
  runLogs: RunRow[],
  today: Date = new Date()
): number {
  const track = TRACKS[level];
  let streak = 0;
  const cursor = new Date(today);

  for (let i = 0; i < 400; i++) {
    const iso = todayISODate(cursor);
    const weekday = cursor.getDay();
    const day = track.schedule.find((s) => s.weekday === weekday);
    const template = day?.templateId ? getTemplate(level, day.templateId) : null;
    const isToday = i === 0;

    if (!template) {
      streak++;
    } else {
      const done = isScheduledWorkoutDoneOn(iso, template.id, template.name, workoutLogs, runLogs, template.type);
      if (done) {
        streak++;
      } else if (isToday) {
        // don't break the streak on an unfinished "today" — just don't count it yet.
      } else {
        break;
      }
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export type DayDotStatus = "done" | "rest" | "missed" | "today-pending" | "upcoming";

export interface WeekDot {
  weekday: number;
  status: DayDotStatus;
}

export function computeWeekDots(
  level: FitnessLevel,
  workoutLogs: WorkoutLogRow[],
  runLogs: RunRow[],
  today: Date = new Date()
): WeekDot[] {
  const track = TRACKS[level];
  const todayWeekday = today.getDay();
  const mondayOffset = todayWeekday === 0 ? -6 : 1 - todayWeekday;
  const monday = new Date(today);
  monday.setDate(today.getDate() + mondayOffset);

  const dots: WeekDot[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const iso = todayISODate(d);
    const day = track.schedule.find((s) => s.weekday === d.getDay());
    const template = day?.templateId ? getTemplate(level, day.templateId) : null;
    const isPast = d < today && iso !== todayISODate(today);
    const isToday = iso === todayISODate(today);

    let status: DayDotStatus;
    if (!template) {
      status = "rest";
    } else if (isScheduledWorkoutDoneOn(iso, template.id, template.name, workoutLogs, runLogs, template.type)) {
      status = "done";
    } else if (isToday) {
      status = "today-pending";
    } else if (isPast) {
      status = "missed";
    } else {
      status = "upcoming";
    }
    dots.push({ weekday: d.getDay(), status });
  }
  return dots;
}

export function sessionsInLastDays(workoutLogs: WorkoutLogRow[], runLogs: RunRow[], days: number, asOf = new Date()): number {
  const cutoff = asOf.getTime() - days * 24 * 60 * 60 * 1000;
  const workoutCount = workoutLogs.filter((l) => new Date(l.date).getTime() >= cutoff).length;
  const runCount = runLogs.filter((r) => new Date(r.date).getTime() >= cutoff).length;
  return workoutCount + runCount;
}
