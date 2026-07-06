import type { Track } from "./types";

export const TRACK_1: Track = {
  level: 1,
  templates: [
    {
      id: "l1-run",
      name: "Walk/Jog Intervals",
      type: "run",
      warmup: "5 min brisk walk to loosen up.",
      exercises: [{ name: "Walk/Jog Intervals", detail: "2 min walk / 1 min easy jog, repeat for 20 min" }],
      axisGains: { endurance: 3 },
    },
    {
      id: "l1-strength",
      name: "Bodyweight Basics",
      type: "strength",
      warmup: "5 min light marching + arm circles.",
      exercises: [
        { name: "Bodyweight Squat", detail: "3 x 8" },
        { name: "Incline Push-Up", detail: "3 x 5" },
        { name: "Walking Lunge", detail: "2 x 6" },
        { name: "Plank Hold", detail: "3 x 15 sec" },
      ],
      axisGains: { strength: 3, grip: 1 },
    },
    {
      id: "l1-circuit",
      name: "Foundation Circuit",
      type: "circuit",
      warmup: "3 min marching in place.",
      exercises: [
        { name: "Step-Ups", detail: "3 x 10 per leg" },
        { name: "Arm Circles", detail: "2 x 30 sec" },
        { name: "Standing Knee Raises", detail: "3 x 10 per side" },
      ],
      axisGains: { power: 2, carry: 1 },
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l1-run" },
    { weekday: 2, templateId: null },
    { weekday: 3, templateId: "l1-strength" },
    { weekday: 4, templateId: null },
    { weekday: 5, templateId: "l1-run" },
    { weekday: 6, templateId: "l1-circuit" },
  ],
};
