import type { FitnessLevel, Goal, Sex } from "@/lib/supabase/database.types";
import { inToCm, lbsToKg } from "@/lib/units";

// Mifflin-St Jeor BMR
export function calcBMR(weightLb: number, heightIn: number, age: number, sex: Sex): number {
  const weightKg = lbsToKg(weightLb);
  const heightCm = inToCm(heightIn);
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === "male" ? base + 5 : base - 161;
}

// Activity multiplier by training level (higher levels train harder/more often).
const ACTIVITY_MULTIPLIER: Record<FitnessLevel, number> = {
  1: 1.3,
  2: 1.4,
  3: 1.55,
  4: 1.65,
  5: 1.75,
};

const GOAL_ADJUSTMENT: Record<Goal, number> = {
  lose: -500,
  maintain: 0,
  gain: 350,
};

export function defaultGoalForLevel(level: FitnessLevel): Goal {
  return level <= 2 ? "lose" : "maintain";
}

export interface CalorieProfile {
  weightLb: number;
  heightIn: number;
  age: number;
  sex: Sex;
  level: FitnessLevel;
  goal: Goal;
}

export function calcDailyCalorieTarget(p: CalorieProfile): number {
  const bmr = calcBMR(p.weightLb, p.heightIn, p.age, p.sex);
  const tdee = bmr * ACTIVITY_MULTIPLIER[p.level];
  const target = tdee + GOAL_ADJUSTMENT[p.goal];
  return Math.max(1200, Math.round(target / 10) * 10);
}

export function calcProteinTargetG(p: Pick<CalorieProfile, "weightLb">): number {
  // ~0.8g per lb bodyweight, a common training-focused target.
  return Math.round(p.weightLb * 0.8);
}
