import type { LevelProgram } from "./types";

export const LEVEL_1_PROGRAM: LevelProgram = {
  level: 1,
  name: "Foundation",
  description:
    "Rebuilding a base. Short walk/jog intervals paired with bodyweight fundamentals, four days a week.",
  exitTestNote:
    "Retake the placement test when a Foundation week feels easy — placing into Mover (or higher) moves you up.",
  templates: [
    {
      id: "l1-jog-interval",
      level: 1,
      title: "Walk/Jog Intervals",
      type: "run",
      warmup: "5 min brisk walk to loosen up.",
      run: {
        kind: "interval",
        targetDurationSec: 20 * 60,
        notes: "Alternate 2 min walk / 1 min easy jog for the full session. Walk any interval you need to.",
      },
      exercises: [],
      repGrowthPerWeek: 0,
      runGrowthPerWeek: 0.1,
    },
    {
      id: "l1-bodyweight-basics",
      level: 1,
      title: "Bodyweight Basics",
      type: "strength",
      warmup: "5 min light marching + arm circles.",
      exercises: [
        { exerciseId: "squat", sets: 3, reps: 8, restSec: 60, notes: "Use a chair behind you if needed for depth confidence." },
        { exerciseId: "pushup", sets: 3, reps: 5, restSec: 60, notes: "Do these against a wall or on your knees if needed." },
        { exerciseId: "lunge", sets: 2, reps: 6, restSec: 60 },
        { exerciseId: "plank", sets: 3, durationSec: 15, restSec: 45 },
      ],
      repGrowthPerWeek: 0.06,
      runGrowthPerWeek: 0,
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l1-jog-interval" },
    { weekday: 2, templateId: null },
    { weekday: 3, templateId: "l1-bodyweight-basics" },
    { weekday: 4, templateId: null },
    { weekday: 5, templateId: "l1-jog-interval" },
    { weekday: 6, templateId: "l1-bodyweight-basics" },
  ],
};
