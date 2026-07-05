import type { FitnessLevel, Goal, Profile, Sex } from "@/types";

// Mifflin-St Jeor BMR
export function calcBMR(weightKg: number, heightCm: number, age: number, sex: Sex): number {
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
  if (level <= 2) return "lose";
  return "maintain";
}

export function calcDailyCalorieTarget(profile: Profile): number {
  const bmr = calcBMR(profile.weightKg, profile.heightCm, profile.age, profile.sex);
  const tdee = bmr * ACTIVITY_MULTIPLIER[profile.level];
  const target = tdee + GOAL_ADJUSTMENT[profile.goal];
  return Math.max(1200, Math.round(target / 10) * 10);
}

export function calcProteinTargetG(profile: Profile): number {
  // ~0.8g per lb bodyweight, a common training-focused target.
  const lbs = profile.weightKg / 0.45359237;
  return Math.round(lbs * 0.8);
}
