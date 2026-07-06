import type { Track } from "./types";

export const TRACK_2: Track = {
  level: 2,
  templates: [
    {
      id: "l2-run",
      name: "Steady State Run",
      type: "run",
      warmup: "5 min brisk walk + leg swings.",
      exercises: [{ name: "Steady Run", detail: "25 min continuous, conversational pace" }],
      axisGains: { endurance: 3, speed: 1 },
    },
    {
      id: "l2-strength",
      name: "Full Body Builder",
      type: "strength",
      warmup: "5 min dynamic stretching.",
      exercises: [
        { name: "Bodyweight/Goblet Squat", detail: "3 x 12" },
        { name: "Push-Up", detail: "3 x 10" },
        { name: "Dumbbell/Towel Row", detail: "3 x 10" },
        { name: "Plank Hold", detail: "3 x 30 sec" },
      ],
      axisGains: { strength: 4, grip: 2 },
    },
    {
      id: "l2-circuit",
      name: "Mover Circuit",
      type: "circuit",
      warmup: "3 min jumping jacks + hip openers.",
      exercises: [
        { name: "Burpees", detail: "4 x 8" },
        { name: "Mountain Climbers", detail: "4 x 20" },
        { name: "Box/Step-Up Jumps", detail: "3 x 10" },
      ],
      axisGains: { power: 3, carry: 2 },
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l2-run" },
    { weekday: 2, templateId: "l2-strength" },
    { weekday: 3, templateId: null },
    { weekday: 4, templateId: "l2-circuit" },
    { weekday: 5, templateId: "l2-run" },
    { weekday: 6, templateId: "l2-strength" },
  ],
};
