import type { RunLog, WorkoutLog } from "@/types";
import type { ScheduledDay } from "@/data/workouts/types";
import { LEVEL_PROGRAMS, getTemplate } from "@/data/workouts";
import { isTemplateDoneOn } from "@/lib/dayStatus";
import { todayISODate } from "@/lib/date";
import type { FitnessLevel } from "@/types";

export function computeStreak(
  level: FitnessLevel,
  workoutLogs: WorkoutLog[],
  runLogs: RunLog[],
  today: Date = new Date()
): number {
  const schedule = LEVEL_PROGRAMS[level].schedule;
  let streak = 0;
  const cursor = new Date(today);

  for (let i = 0; i < 400; i++) {
    const iso = todayISODate(cursor);
    const weekday = cursor.getDay();
    const day = schedule.find((s) => s.weekday === weekday);
    const template = day?.templateId ? getTemplate(level, day.templateId) : null;
    const isToday = i === 0;

    if (!template) {
      streak++;
    } else {
      const done = isTemplateDoneOn(iso, template, workoutLogs, runLogs);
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
  workoutLogs: WorkoutLog[],
  runLogs: RunLog[],
  today: Date = new Date()
): WeekDot[] {
  const schedule = LEVEL_PROGRAMS[level].schedule;
  const todayWeekday = today.getDay();
  const mondayOffset = todayWeekday === 0 ? -6 : 1 - todayWeekday;
  const monday = new Date(today);
  monday.setDate(today.getDate() + mondayOffset);

  const dots: WeekDot[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const iso = todayISODate(d);
    const day = schedule.find((s: ScheduledDay) => s.weekday === d.getDay());
    const template = day?.templateId ? getTemplate(level, day.templateId) : null;
    const isPast = d < today && iso !== todayISODate(today);
    const isToday = iso === todayISODate(today);

    let status: DayDotStatus;
    if (!template) {
      status = "rest";
    } else if (isTemplateDoneOn(iso, template, workoutLogs, runLogs)) {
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
