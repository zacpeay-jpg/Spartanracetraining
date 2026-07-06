import type { FitnessLevel } from "@/lib/supabase/database.types";
import type { Track, WorkoutTemplate } from "./types";
import { TRACK_1 } from "./level1";
import { TRACK_2 } from "./level2";
import { TRACK_3 } from "./level3";
import { TRACK_4 } from "./level4";
import { TRACK_5 } from "./level5";

export const TRACKS: Record<FitnessLevel, Track> = {
  1: TRACK_1,
  2: TRACK_2,
  3: TRACK_3,
  4: TRACK_4,
  5: TRACK_5,
};

export function getTemplate(level: FitnessLevel, templateId: string): WorkoutTemplate | null {
  return TRACKS[level].templates.find((t) => t.id === templateId) ?? null;
}

export function scheduledTemplateForDate(level: FitnessLevel, date: Date): WorkoutTemplate | null {
  const track = TRACKS[level];
  const day = track.schedule.find((s) => s.weekday === date.getDay());
  if (!day || !day.templateId) return null;
  return getTemplate(level, day.templateId);
}

export type { Track, WorkoutTemplate, WorkoutExercise, ScheduledDay, WorkoutType } from "./types";
