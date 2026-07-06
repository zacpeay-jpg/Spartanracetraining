import type { Track } from "./types";

export const TRACK_5: Track = {
  level: 5,
  templates: [
    {
      id: "l5-run",
      name: "Race Pace Long Run",
      type: "run",
      warmup: "5 min easy jog + strides.",
      exercises: [{ name: "Race Pace Long Run", detail: "45 min, final 15 min at goal race pace" }],
      axisGains: { endurance: 3, speed: 3 },
    },
    {
      id: "l5-strength",
      name: "Maintenance Strength",
      type: "strength",
      warmup: "5 min mobility + activation circuit.",
      exercises: [
        { name: "Pull-Up", detail: "5 x 12" },
        { name: "Push-Up", detail: "5 x 25" },
        { name: "Weighted Squat", detail: "5 x 20" },
        { name: "Dead Hang", detail: "5 x 60 sec" },
      ],
      axisGains: { strength: 4, grip: 4 },
    },
    {
      id: "l5-circuit",
      name: "Full OCR Simulation",
      type: "circuit",
      warmup: "5 min dynamic warm-up + burpee build-up.",
      exercises: [
        { name: "Broken Run w/ Obstacles", detail: "8 rounds: run / carry / burpees / wall climb" },
        { name: "Sandbag Carry", detail: "5 x 90 sec" },
        { name: "Spear Throw + Bucket Carry", detail: "4 rounds" },
      ],
      axisGains: { power: 5, carry: 5, endurance: 2 },
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l5-run" },
    { weekday: 2, templateId: "l5-strength" },
    { weekday: 3, templateId: "l5-circuit" },
    { weekday: 4, templateId: "l5-run" },
    { weekday: 5, templateId: "l5-strength" },
    { weekday: 6, templateId: "l5-circuit" },
  ],
};
