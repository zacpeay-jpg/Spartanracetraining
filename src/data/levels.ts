import type { FitnessLevel } from "@/lib/supabase/database.types";

export interface LevelInfo {
  level: FitnessLevel;
  name: string;
  blurb: string;
  color: string;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, name: "Foundation", blurb: "Sedentary, out of shape, building from zero.", color: "#8A7C6A" },
  { level: 2, name: "Mover", blurb: "Overweight but active in daily life.", color: "#A98A5A" },
  { level: 3, name: "Healthy", blurb: "Healthy weight, in shape, not yet trained.", color: "#D6A94F" },
  { level: 4, name: "Athlete", blurb: "Fit and capable of most workouts.", color: "#C1673A" },
  { level: 5, name: "Spartan", blurb: "Race-ready. Maintenance mode.", color: "#D65420" },
];

export function levelInfo(level: FitnessLevel): LevelInfo {
  return LEVELS[level - 1];
}
