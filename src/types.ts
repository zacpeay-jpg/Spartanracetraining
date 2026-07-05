export type Sex = "male" | "female";

export type EquipmentKey =
  | "pullUpBar"
  | "dumbbells"
  | "sandbag"
  | "bucket"
  | "treadmill"
  | "outdoorAccess";

export type EquipmentStatus = "have" | "na";

export type Equipment = Record<EquipmentKey, EquipmentStatus>;

export type Goal = "lose" | "maintain" | "gain";

export type FitnessLevel = 1 | 2 | 3 | 4 | 5;

export interface Profile {
  name: string;
  age: number;
  heightCm: number;
  weightKg: number;
  sex: Sex;
  goal: Goal;
  equipment: Equipment;
  level: FitnessLevel;
  raceDateISO: string;
  onboardingComplete: boolean;
  createdAtISO: string;
}

export type ExamTestId =
  | "mileRun"
  | "pushups"
  | "pullups"
  | "burpees3min"
  | "deadHang"
  | "squats2min"
  | "plank";

export interface ExamTestResult {
  testId: ExamTestId;
  na: boolean;
  rawValue: number | null;
  bracketIndex: number | null; // 0-4, 4 = best
}

export interface ExamResult {
  id: string;
  dateISO: string;
  results: ExamTestResult[];
  placedLevel: FitnessLevel;
  isRetest: boolean;
}

export interface LoggedSetEntry {
  reps?: number;
  weightKg?: number;
  durationSec?: number;
  distanceM?: number;
  completed: boolean;
}

export interface WorkoutLogExercise {
  exerciseId: string;
  sets: LoggedSetEntry[];
}

export interface WorkoutLog {
  id: string;
  templateId: string;
  level: FitnessLevel;
  dateISO: string;
  durationSec: number;
  exercises: WorkoutLogExercise[];
  completed: boolean;
}

export interface RunLog {
  id: string;
  dateISO: string;
  distanceM: number;
  durationSec: number;
  source: "gps" | "manual";
  route?: { lat: number; lng: number; ts: number }[];
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  proteinG?: number;
  carbsG?: number;
  fatG?: number;
}

export type MealSection = "breakfast" | "lunch" | "dinner" | "snacks";

export interface FoodLogEntry {
  id: string;
  dateISO: string; // yyyy-mm-dd
  section: MealSection;
  food: FoodItem;
  loggedAtISO: string;
}

export interface AppSettings {
  hapticsEnabled: boolean;
  reducedMotion: boolean;
}

export const STRENGTH_AXES = [
  "endurance",
  "speed",
  "strength",
  "grip",
  "power",
  "carry",
] as const;

export type StrengthAxis = (typeof STRENGTH_AXES)[number];

export type StrengthMap = Record<StrengthAxis, number>;

export interface StrengthSnapshot {
  dateISO: string;
  scores: StrengthMap;
}
