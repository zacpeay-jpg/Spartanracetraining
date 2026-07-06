import type { Track } from "./types";

export const TRACK_3: Track = {
  level: 3,
  templates: [
    {
      id: "l3-run",
      name: "Tempo Run",
      type: "run",
      warmup: "5 min easy jog + dynamic stretching.",
      exercises: [{ name: "Tempo Run", detail: "30 min, last 10 min at a comfortably hard pace" }],
      axisGains: { endurance: 3, speed: 2 },
    },
    {
      id: "l3-strength",
      name: "Spartan Strength",
      type: "strength",
      warmup: "5 min jump rope or high knees.",
      exercises: [
        { name: "Goblet Squat", detail: "4 x 12" },
        { name: "Push-Up", detail: "4 x 15" },
        { name: "Pull-Up / Inverted Row", detail: "4 x 8" },
        { name: "Farmer Carry", detail: "3 x 40 sec" },
      ],
      axisGains: { strength: 4, grip: 3, carry: 2 },
    },
    {
      id: "l3-circuit",
      name: "OCR Circuit",
      type: "circuit",
      warmup: "3 min burpee build-up.",
      exercises: [
        { name: "Burpees", detail: "5 x 10" },
        { name: "Box/Broad Jumps", detail: "4 x 8" },
        { name: "Sandbag/Bucket Carry", detail: "3 x 60 sec" },
        { name: "Wall Climb Progression", detail: "3 x 5" },
      ],
      axisGains: { power: 4, carry: 3 },
    },
  ],
  schedule: [
    { weekday: 0, templateId: null },
    { weekday: 1, templateId: "l3-run" },
    { weekday: 2, templateId: "l3-strength" },
    { weekday: 3, templateId: "l3-circuit" },
    { weekday: 4, templateId: null },
    { weekday: 5, templateId: "l3-run" },
    { weekday: 6, templateId: "l3-strength" },
  ],
};
