import { STRENGTH_AXES, type StrengthAxis } from "@/types";

export const AXES = STRENGTH_AXES;

export const AXIS_LABELS: Record<StrengthAxis, string> = {
  endurance: "Endurance",
  speed: "Speed",
  strength: "Strength",
  grip: "Grip",
  power: "Power",
  carry: "Carry",
};

export const AXIS_DESCRIPTIONS: Record<StrengthAxis, string> = {
  endurance: "Long-run distance capability, fed by your logged runs.",
  speed: "Mile / 5K pace, fed by your fastest recent runs.",
  strength: "Push, squat, and press volume from completed workouts.",
  grip: "Dead hangs, towel hangs, and pull-ups from completed workouts.",
  power: "Burpee output and circuit work capacity.",
  carry: "Loaded carry duration under load.",
};
