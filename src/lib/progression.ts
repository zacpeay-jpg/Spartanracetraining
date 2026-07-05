import type { WorkoutLog } from "@/types";
import type { ExercisePrescription, WorkoutTemplate } from "@/data/workouts/types";
import { startOfWeek } from "@/lib/date";

const MAX_GROWTH_MULTIPLIER = 2.5;

export function weeksActiveAtLevel(logs: WorkoutLog[], level: number): number {
  const weeks = new Set<number>();
  for (const log of logs) {
    if (log.level !== level || !log.completed) continue;
    weeks.add(startOfWeek(new Date(log.dateISO)).getTime());
  }
  return weeks.size;
}

function growthMultiplier(growthPerWeek: number, weeksActive: number): number {
  if (growthPerWeek <= 0) return 1;
  return Math.min(MAX_GROWTH_MULTIPLIER, 1 + growthPerWeek * weeksActive);
}

export function effectiveExercise(
  prescription: ExercisePrescription,
  template: WorkoutTemplate,
  weeksActive: number
): ExercisePrescription {
  const mult = growthMultiplier(template.repGrowthPerWeek, weeksActive);
  return {
    ...prescription,
    reps: prescription.reps ? Math.round(prescription.reps * mult) : prescription.reps,
    durationSec: prescription.durationSec
      ? Math.round(prescription.durationSec * mult)
      : prescription.durationSec,
  };
}

export function effectiveTemplate(template: WorkoutTemplate, weeksActive: number): WorkoutTemplate {
  const runMult = growthMultiplier(template.runGrowthPerWeek, weeksActive);
  return {
    ...template,
    run: template.run
      ? {
          ...template.run,
          targetDurationSec: template.run.targetDurationSec
            ? Math.round(template.run.targetDurationSec * runMult)
            : template.run.targetDurationSec,
          targetDistanceM: template.run.targetDistanceM
            ? Math.round(template.run.targetDistanceM * runMult)
            : template.run.targetDistanceM,
        }
      : undefined,
    exercises: template.exercises.map((ex) => effectiveExercise(ex, template, weeksActive)),
  };
}
