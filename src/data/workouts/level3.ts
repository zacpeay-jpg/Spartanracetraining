import type { LevelProgram } from "./types";

export const LEVEL_3_PROGRAM: LevelProgram = {
  level: 3,
  name: "Healthy",
  description: "Building from 5K toward 10K distance with dedicated pull-up and grip development, five days a week.",
  exitTestNote:
    "Retake the placement test once 10K-range runs and grip work feel strong — placing into Athlete (or higher) moves you up.",
  templates: [
    {
      id: "l3-5k-building-run",
      level: 3,
      title: "5K Building Run",
      type: "run",
      warmup: "5 min easy jog + leg swings.",
      run: {
        kind: "continuous",
        targetDurationSec: 28 * 60,
        notes: "Steady aerobic pace — you should be able to hold a conversation.",
      },
      exercises: [],
      repGrowthPerWeek: 0,
      runGrowthPerWeek: 0.1,
    },
    {
      id: "l3-tempo-run",
      level: 3,
      title: "Tempo Run",
      type: "run",
      warmup: "5 min easy jog.",
      run: {
        kind: "continuous",
        targetDurationSec: 22 * 60,
        notes: "Comfortably hard pace — faster than your building runs, sustained for the full session.",
      },
      exercises: [],
      repGrowthPerWeek: 0,
      runGrowthPerWeek: 0.08,
    },
    {
      id: "l3-grip-pull-development",
      level: 3,
      title: "Grip & Pull Development",
      type: "strength",
      warmup: "5 min arm circles + scap pulls on the bar.",
      exercises: [
        { exerciseId: "pullup", sets: 4, reps: 4, restSec: 90 },
        { exerciseId: "dead-hang", sets: 3, durationSec: 20, restSec: 60 },
        { exerciseId: "dumbbell-row", sets: 3, reps: 12, restSec: 60 },
      ],
      repGrowthPerWeek: 0.06,
      runGrowthPerWeek: 0,
    },
    {
      id: "l3-strength-circuit",
      level: 3,
      title: "Strength Circuit",
      type: "circuit",
      warmup: "5 min dynamic warmup.",
      exercises: [
        { exerciseId: "squat", sets: 4, reps: 16, restSec: 60 },
        { exerciseId: "pushup", sets: 4, reps: 12, restSec: 60 },
        { exerciseId: "lunge", sets: 3, reps: 12, restSec: 60 },
        { exerciseId: "plank", sets: 3, durationSec: 45, restSec: 45 },
      ],
      repGrowthPerWeek: 0.06,
      runGrowthPerWeek: 0,
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l3-5k-building-run" },
    { weekday: 2, templateId: "l3-grip-pull-development" },
    { weekday: 3, templateId: "l3-strength-circuit" },
    { weekday: 4, templateId: "l3-tempo-run" },
    { weekday: 5, templateId: "l3-grip-pull-development" },
    { weekday: 6, templateId: null },
  ],
};
