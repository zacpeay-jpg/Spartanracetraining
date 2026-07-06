import type { Track } from "./types";

export const TRACK_4: Track = {
  level: 4,
  templates: [
    {
      id: "l4-run",
      name: "Hill Repeats",
      type: "run",
      warmup: "5 min easy jog.",
      exercises: [{ name: "Hill Repeats", detail: "8 x hard uphill effort, walk down to recover, 35 min total" }],
      axisGains: { endurance: 3, speed: 3, power: 1 },
    },
    {
      id: "l4-strength",
      name: "Heavy Grip & Push",
      type: "strength",
      warmup: "5 min dynamic mobility + activation.",
      exercises: [
        { name: "Weighted/Goblet Squat", detail: "4 x 15" },
        { name: "Push-Up", detail: "4 x 20" },
        { name: "Pull-Up", detail: "4 x 10" },
        { name: "Dead Hang", detail: "4 x 45 sec" },
      ],
      axisGains: { strength: 5, grip: 4 },
    },
    {
      id: "l4-circuit",
      name: "Race Simulation Circuit",
      type: "circuit",
      warmup: "4 min burpee + mobility build-up.",
      exercises: [
        { name: "Broken Run w/ Burpees", detail: "6 rounds: 3 min run / 10 burpees" },
        { name: "Sandbag Carry", detail: "4 x 60 sec" },
        { name: "Wall Climb / Monkey Bar Sim", detail: "4 x 6" },
      ],
      axisGains: { power: 5, carry: 4, endurance: 2 },
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l4-run" },
    { weekday: 2, templateId: "l4-strength" },
    { weekday: 3, templateId: "l4-circuit" },
    { weekday: 4, templateId: "l4-run" },
    { weekday: 5, templateId: "l4-strength" },
    { weekday: 6, templateId: "l4-circuit" },
  ],
};
