import type { FitnessLevel } from "@/types";

export interface ExercisePrescription {
  exerciseId: string;
  sets: number;
  reps?: number;
  durationSec?: number;
  restSec: number;
  notes?: string;
}

export interface RunPrescription {
  kind: "interval" | "continuous" | "broken" | "hill" | "long" | "race-sim";
  targetDurationSec?: number;
  targetDistanceM?: number;
  notes: string;
}

export interface WorkoutTemplate {
  id: string;
  level: FitnessLevel;
  title: string;
  type: "run" | "strength" | "circuit" | "hybrid";
  warmup: string;
  run?: RunPrescription;
  exercises: ExercisePrescription[];
  /** Weekly per-exercise growth rate applied by the progression engine (e.g. 0.05 = +5%/week). */
  repGrowthPerWeek: number;
  runGrowthPerWeek: number;
}

export interface ScheduledDay {
  weekday: number; // 0 = Sunday ... 6 = Saturday
  templateId: string | null; // null = rest day
}

export interface LevelProgram {
  level: FitnessLevel;
  name: string;
  description: string;
  templates: WorkoutTemplate[];
  schedule: ScheduledDay[];
  exitTestNote: string;
}
