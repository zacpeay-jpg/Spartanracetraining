import type { ExamResult, RunLog, StrengthAxis, StrengthMap, WorkoutLog } from "@/types";
import { STRENGTH_AXES } from "@/types";
import { getExercise } from "@/data/exercises";
import { paceSecPerMile, metersToMiles } from "@/lib/units";

const WINDOW_DAYS = 30;
const RACE_DISTANCE_MILES = 6.2; // Spartan Super ~10K

function withinWindow(iso: string, asOf: Date, windowDays = WINDOW_DAYS): boolean {
  const t = new Date(iso).getTime();
  const end = asOf.getTime();
  const start = end - windowDays * 24 * 60 * 60 * 1000;
  return t <= end && t >= start;
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, v));
}

/** Baseline scores derived from the most recent exam taken on/before asOf. */
function examBaseline(exam: ExamResult | null): StrengthMap {
  const base: StrengthMap = { endurance: 20, speed: 20, strength: 20, grip: 15, power: 20, carry: 20 };
  if (!exam) return base;

  const byId = new Map(exam.results.map((r) => [r.testId, r]));
  const bracketScore = (testId: string): number | null => {
    const r = byId.get(testId as any);
    if (!r || r.na || r.bracketIndex === null) return null;
    return r.bracketIndex * 25;
  };

  const mile = bracketScore("mileRun");
  if (mile !== null) {
    base.endurance = mile;
    base.speed = mile;
  }

  const pushups = bracketScore("pushups");
  const squats = bracketScore("squats2min");
  const strengthVals = [pushups, squats].filter((v): v is number => v !== null);
  if (strengthVals.length > 0) {
    base.strength = strengthVals.reduce((a, b) => a + b, 0) / strengthVals.length;
  }

  const pullups = bracketScore("pullups");
  const deadHang = bracketScore("deadHang");
  const gripVals = [pullups, deadHang].filter((v): v is number => v !== null);
  if (gripVals.length > 0) {
    base.grip = gripVals.reduce((a, b) => a + b, 0) / gripVals.length;
  }

  const burpees = bracketScore("burpees3min");
  if (burpees !== null) base.power = burpees;

  return base;
}

/** Normalized 0-100 value for a single logged set against its exercise's target100. */
function setValue(metric: number | undefined, target100: number): number | null {
  if (metric === undefined || metric === null) return null;
  return clamp((metric / target100) * 100);
}

function recentExerciseScores(
  logs: WorkoutLog[],
  axis: StrengthAxis,
  asOf: Date
): number[] {
  const values: number[] = [];
  for (const log of logs) {
    if (!withinWindow(log.dateISO, asOf)) continue;
    for (const ex of log.exercises) {
      let def;
      try {
        def = getExercise(ex.exerciseId);
      } catch {
        continue;
      }
      if (!def.axisTags.includes(axis)) continue;
      for (const set of ex.sets) {
        if (!set.completed) continue;
        const raw =
          def.primaryMetric === "reps"
            ? set.reps
            : def.primaryMetric === "durationSec"
            ? set.durationSec
            : def.primaryMetric === "weightKg"
            ? set.weightKg
            : set.distanceM;
        const v = setValue(raw, def.target100);
        if (v !== null) values.push(v);
      }
    }
  }
  return values;
}

function recentRunScores(runs: RunLog[], asOf: Date): { endurance: number[]; speed: number[] } {
  const endurance: number[] = [];
  const speed: number[] = [];
  for (const run of runs) {
    if (!withinWindow(run.dateISO, asOf)) continue;
    const miles = metersToMiles(run.distanceM);
    endurance.push(clamp((miles / RACE_DISTANCE_MILES) * 100));

    if (miles >= 0.9) {
      const paceSec = paceSecPerMile(run.distanceM, run.durationSec);
      // 7:00/mi -> 100, 13:00/mi -> 0, linear between.
      const score = clamp(((780 - paceSec) / (780 - 420)) * 100);
      speed.push(score);
    }
  }
  return { endurance, speed };
}

function average(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function computeStrengthMap(
  exam: ExamResult | null,
  workoutLogs: WorkoutLog[],
  runLogs: RunLog[],
  asOf: Date = new Date()
): StrengthMap {
  const baseline = examBaseline(exam);
  const result = { ...baseline };

  const { endurance: enduranceRuns, speed: speedRuns } = recentRunScores(runLogs, asOf);
  const enduranceAvg = average(enduranceRuns);
  const speedAvg = average(speedRuns);
  if (enduranceAvg !== null) result.endurance = clamp(baseline.endurance * 0.25 + enduranceAvg * 0.75);
  if (speedAvg !== null) result.speed = clamp(baseline.speed * 0.25 + speedAvg * 0.75);

  for (const axis of STRENGTH_AXES) {
    if (axis === "endurance" || axis === "speed") continue;
    const vals = recentExerciseScores(workoutLogs, axis, asOf);
    const avg = average(vals);
    if (avg !== null) {
      result[axis] = clamp(baseline[axis] * 0.25 + avg * 0.75);
    }
  }

  for (const axis of STRENGTH_AXES) {
    result[axis] = Math.round(result[axis]);
  }

  return result;
}

export const AXIS_LABELS: Record<StrengthAxis, string> = {
  endurance: "Endurance",
  speed: "Speed",
  strength: "Strength",
  grip: "Grip",
  power: "Power",
  carry: "Carry",
};

export const AXIS_DESCRIPTIONS: Record<StrengthAxis, string> = {
  endurance: "Long-run distance capability, fed by your logged runs.",
  speed: "Mile / 5K pace, fed by your fastest recent runs.",
  strength: "Push, squat, and press volume from logged workouts.",
  grip: "Dead hangs, towel hangs, and pull-ups from logged workouts.",
  power: "Burpee output and circuit work capacity.",
  carry: "Loaded carry duration under load.",
};

export const AXIS_TOP_EXERCISE: Record<StrengthAxis, string> = {
  endurance: "broken-run",
  speed: "hill-repeat",
  strength: "squat",
  grip: "dead-hang",
  power: "burpee",
  carry: "farmer-carry",
};
