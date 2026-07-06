import type { EquipmentKey } from "@/lib/supabase/database.types";
import type { ExamTestId } from "@/types";

export type ExamInputType = "stopwatch_down" | "max_reps" | "timed_reps" | "max_hold";

export interface ExamBracket {
  label: string;
  // For lowerIsBetter tests (time-based), max is the upper bound (exclusive) of this bracket.
  // For higherIsBetter tests, min is the lower bound (inclusive) of this bracket.
  max?: number;
  min?: number;
}

export interface ExamTestDef {
  id: ExamTestId;
  title: string;
  instructions: string;
  inputType: ExamInputType;
  unit: "sec" | "reps";
  lowerIsBetter: boolean;
  durationSec?: number;
  equipmentRequired?: EquipmentKey;
  brackets: ExamBracket[]; // index 0 = worst, 4 = best
}

export const EXAM_TESTS: ExamTestDef[] = [
  {
    id: "mileRun",
    title: "1-Mile Run/Walk",
    instructions:
      "Cover 1 mile as fast as you can, running or walking. Use a stopwatch to record your time.",
    inputType: "stopwatch_down",
    unit: "sec",
    lowerIsBetter: true,
    brackets: [
      { label: "> 16:00", max: Infinity },
      { label: "13:00 - 16:00", max: 960 },
      { label: "10:00 - 13:00", max: 780 },
      { label: "8:00 - 10:00", max: 600 },
      { label: "< 8:00", max: 480 },
    ],
  },
  {
    id: "pushups",
    title: "Max Push-Ups",
    instructions: "Do as many strict push-ups unbroken (no rest) as you can.",
    inputType: "max_reps",
    unit: "reps",
    lowerIsBetter: false,
    brackets: [
      { label: "0-5", min: 0 },
      { label: "6-15", min: 6 },
      { label: "16-25", min: 16 },
      { label: "26-40", min: 26 },
      { label: "40+", min: 41 },
    ],
  },
  {
    id: "pullups",
    title: "Max Pull-Ups",
    instructions: "Do as many strict pull-ups as you can, dead hang to chin over bar.",
    inputType: "max_reps",
    unit: "reps",
    lowerIsBetter: false,
    equipmentRequired: "pullUpBar",
    brackets: [
      { label: "0", min: 0 },
      { label: "1-3", min: 1 },
      { label: "4-7", min: 4 },
      { label: "8-12", min: 8 },
      { label: "13+", min: 13 },
    ],
  },
  {
    id: "burpees3min",
    title: "Max Burpees in 3 Minutes",
    instructions: "Perform as many full burpees as possible in 3 minutes.",
    inputType: "timed_reps",
    unit: "reps",
    lowerIsBetter: false,
    durationSec: 180,
    brackets: [
      { label: "< 15", min: 0 },
      { label: "15-30", min: 15 },
      { label: "31-45", min: 31 },
      { label: "46-60", min: 46 },
      { label: "60+", min: 61 },
    ],
  },
  {
    id: "deadHang",
    title: "Dead Hang Max Time",
    instructions: "Hang from a bar with arms fully extended for as long as possible.",
    inputType: "max_hold",
    unit: "sec",
    lowerIsBetter: false,
    equipmentRequired: "pullUpBar",
    brackets: [
      { label: "< 10s", min: 0 },
      { label: "10-25s", min: 10 },
      { label: "26-45s", min: 26 },
      { label: "46-75s", min: 46 },
      { label: "75s+", min: 76 },
    ],
  },
  {
    id: "squats2min",
    title: "Bodyweight Squats in 2 Minutes",
    instructions: "Perform as many full-depth bodyweight squats as possible in 2 minutes.",
    inputType: "timed_reps",
    unit: "reps",
    lowerIsBetter: false,
    durationSec: 120,
    brackets: [
      { label: "< 20", min: 0 },
      { label: "20-40", min: 20 },
      { label: "41-60", min: 41 },
      { label: "61-80", min: 61 },
      { label: "80+", min: 81 },
    ],
  },
  {
    id: "plank",
    title: "Plank Max Hold",
    instructions: "Hold a forearm plank with a straight line from head to heels for as long as possible.",
    inputType: "max_hold",
    unit: "sec",
    lowerIsBetter: false,
    brackets: [
      { label: "< 30s", min: 0 },
      { label: "30-60s", min: 30 },
      { label: "1-2 min", min: 60 },
      { label: "2-3 min", min: 120 },
      { label: "3 min+", min: 180 },
    ],
  },
];

export function getExamTest(id: ExamTestId): ExamTestDef {
  const t = EXAM_TESTS.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown exam test ${id}`);
  return t;
}
