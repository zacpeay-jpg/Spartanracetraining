import type { ExamTestResult, StrengthMap } from "@/types";

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, v));
}

/** Seeds the strength_map from a completed entrance exam's bracket scores (0-4 -> 0-100). */
export function strengthMapFromExam(results: ExamTestResult[]): StrengthMap {
  const base: StrengthMap = { endurance: 20, speed: 20, strength: 20, grip: 15, power: 20, carry: 20 };

  const byId = new Map(results.map((r) => [r.testId, r]));
  const bracketScore = (testId: string): number | null => {
    const r = byId.get(testId as ExamTestResult["testId"]);
    if (!r || r.na || r.bracketIndex === null) return null;
    return r.bracketIndex * 25;
  };
  const avg = (vals: (number | null)[]): number | null => {
    const nums = vals.filter((v): v is number => v !== null);
    return nums.length > 0 ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
  };

  const mile = bracketScore("mileRun");
  if (mile !== null) {
    base.endurance = mile;
    base.speed = mile;
  }

  const strengthAvg = avg([bracketScore("pushups"), bracketScore("squats2min")]);
  if (strengthAvg !== null) base.strength = strengthAvg;

  const gripAvg = avg([bracketScore("pullups"), bracketScore("deadHang")]);
  if (gripAvg !== null) base.grip = gripAvg;

  const burpees = bracketScore("burpees3min");
  if (burpees !== null) base.power = burpees;

  const plank = bracketScore("plank");
  if (plank !== null) base.strength = avg([base.strength, plank]) ?? base.strength;

  for (const key of Object.keys(base) as (keyof StrengthMap)[]) {
    base[key] = clamp(Math.round(base[key]));
  }

  return base;
}

export function applyAxisGains(current: StrengthMap, gains: Partial<StrengthMap>): StrengthMap {
  const next = { ...current };
  for (const key of Object.keys(gains) as (keyof StrengthMap)[]) {
    const gain = gains[key] ?? 0;
    next[key] = clamp(Math.round((next[key] ?? 0) + gain));
  }
  return next;
}
