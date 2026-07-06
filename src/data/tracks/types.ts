import type { FitnessLevel } from "@/lib/supabase/database.types";
import type { StrengthMap } from "@/types";

export interface WorkoutExercise {
  name: string;
  detail: string;
}

export type WorkoutType = "run" | "strength" | "circuit";

export interface WorkoutTemplate {
  id: string;
  name: string;
  type: WorkoutType;
  warmup: string;
  exercises: WorkoutExercise[];
  /** Added to strength_map (clamped 0-100) each time this workout is marked complete. */
  axisGains: Partial<StrengthMap>;
}

export interface ScheduledDay {
  weekday: number; // 0 = Sunday ... 6 = Saturday
  templateId: string | null; // null = rest day
}

export interface Track {
  level: FitnessLevel;
  templates: WorkoutTemplate[];
  schedule: ScheduledDay[];
}
