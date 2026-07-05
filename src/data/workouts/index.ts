import type { FitnessLevel } from "@/types";
import type { LevelProgram, WorkoutTemplate } from "./types";
import { LEVEL_1_PROGRAM } from "./level1";
import { LEVEL_2_PROGRAM } from "./level2";
import { LEVEL_3_PROGRAM } from "./level3";
import { LEVEL_4_PROGRAM } from "./level4";
import { LEVEL_5_PROGRAM } from "./level5";

export const LEVEL_PROGRAMS: Record<FitnessLevel, LevelProgram> = {
  1: LEVEL_1_PROGRAM,
  2: LEVEL_2_PROGRAM,
  3: LEVEL_3_PROGRAM,
  4: LEVEL_4_PROGRAM,
  5: LEVEL_5_PROGRAM,
};

export function getTemplate(level: FitnessLevel, templateId: string): WorkoutTemplate {
  const program = LEVEL_PROGRAMS[level];
  const t = program.templates.find((x) => x.id === templateId);
  if (!t) throw new Error(`Unknown template ${templateId} for level ${level}`);
  return t;
}

export function findTemplateById(templateId: string): WorkoutTemplate | null {
  for (const level of Object.values(LEVEL_PROGRAMS)) {
    const t = level.templates.find((x) => x.id === templateId);
    if (t) return t;
  }
  return null;
}

export function scheduledTemplateForDate(level: FitnessLevel, date: Date): WorkoutTemplate | null {
  const program = LEVEL_PROGRAMS[level];
  const day = program.schedule.find((s) => s.weekday === date.getDay());
  if (!day || !day.templateId) return null;
  return getTemplate(level, day.templateId);
}

export type { LevelProgram, WorkoutTemplate, ExercisePrescription, RunPrescription, ScheduledDay } from "./types";
