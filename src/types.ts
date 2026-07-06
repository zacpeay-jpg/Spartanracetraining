export const STRENGTH_AXES = ["endurance", "speed", "strength", "grip", "power", "carry"] as const;
export type StrengthAxis = (typeof STRENGTH_AXES)[number];
export type StrengthMap = Record<StrengthAxis, number>;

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
