import type { LevelProgram } from "./types";

export const LEVEL_2_PROGRAM: LevelProgram = {
  level: 2,
  name: "Mover",
  description:
    "Continuous running progression plus fundamental strength work, five days a week.",
  exitTestNote:
    "Retake the placement test once continuous runs feel comfortable — placing into Healthy (or higher) moves you up.",
  templates: [
    {
      id: "l2-continuous-run",
      level: 2,
      title: "Continuous Run",
      type: "run",
      warmup: "5 min brisk walk into an easy jog.",
      run: {
        kind: "continuous",
        targetDurationSec: 18 * 60,
        notes: "Jog the whole session at a conversational pace. Slow down before you'd need to stop.",
      },
      exercises: [],
      repGrowthPerWeek: 0,
      runGrowthPerWeek: 0.1,
    },
    {
      id: "l2-fundamental-strength",
      level: 2,
      title: "Fundamental Strength",
      type: "strength",
      warmup: "5 min dynamic stretching + bodyweight squats.",
      exercises: [
        { exerciseId: "squat", sets: 3, reps: 12, restSec: 60 },
        { exerciseId: "pushup", sets: 3, reps: 8, restSec: 60 },
        { exerciseId: "dumbbell-row", sets: 3, reps: 10, restSec: 60 },
        { exerciseId: "plank", sets: 3, durationSec: 30, restSec: 45 },
      ],
      repGrowthPerWeek: 0.06,
      runGrowthPerWeek: 0,
    },
    {
      id: "l2-circuit-basics",
      level: 2,
      title: "Circuit Basics",
      type: "circuit",
      warmup: "5 min jump rope or jog in place.",
      exercises: [
        { exerciseId: "burpee", sets: 3, reps: 6, restSec: 45 },
        { exerciseId: "lunge", sets: 3, reps: 10, restSec: 45 },
        { exerciseId: "mountain-climbers", sets: 3, reps: 20, restSec: 45 },
      ],
      repGrowthPerWeek: 0.06,
      runGrowthPerWeek: 0,
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l2-continuous-run" },
    { weekday: 2, templateId: "l2-fundamental-strength" },
    { weekday: 3, templateId: null },
    { weekday: 4, templateId: "l2-continuous-run" },
    { weekday: 5, templateId: "l2-fundamental-strength" },
    { weekday: 6, templateId: "l2-circuit-basics" },
  ],
};
