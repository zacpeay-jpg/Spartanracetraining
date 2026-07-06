import { STRENGTH_AXES, type StrengthAxis, type StrengthMap } from "@/types";
import { daysBetween } from "@/lib/date";

export const RACE_READY_THRESHOLD = 70;
const BASELINE = 20;

export interface ReadinessRow {
  axis: StrengthAxis;
  current: number;
  onTrack: number; // where you "should" be today, given a straight line from baseline to threshold by race day
  threshold: number; // race-ready minimum
  behindPace: boolean;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function onTrackValue(startDateISO: string, raceDateISO: string, today: Date = new Date()): number {
  const todayISO = today.toISOString().slice(0, 10);
  const totalDays = daysBetween(startDateISO, raceDateISO);
  const elapsedDays = daysBetween(startDateISO, todayISO);
  const frac = totalDays <= 0 ? 1 : clamp(elapsedDays / totalDays);
  return Math.round(BASELINE + (RACE_READY_THRESHOLD - BASELINE) * frac);
}

export function computeReadiness(
  strengthMap: StrengthMap,
  startDateISO: string,
  raceDateISO: string,
  today: Date = new Date()
): ReadinessRow[] {
  const onTrack = onTrackValue(startDateISO, raceDateISO, today);
  return STRENGTH_AXES.map((axis) => ({
    axis,
    current: strengthMap[axis],
    onTrack,
    threshold: RACE_READY_THRESHOLD,
    behindPace: strengthMap[axis] < onTrack,
  }));
}

export interface StraightTalk {
  headline: string;
  body: string;
  tone: "good" | "warning" | "bad";
}

/** Brutally honest verdict, driven by training frequency (last 14 days) and how many axes trail pace. */
export function straightTalk(sessions14: number, axesBehind: number, totalAxes = STRENGTH_AXES.length): StraightTalk {
  if (sessions14 === 0) {
    return {
      tone: "bad",
      headline: "You haven't trained in two weeks.",
      body:
        "Zero sessions in the last 14 days. At this rate March 2028 is not happening. Open the Train tab and do something today — anything.",
    };
  }
  if (sessions14 < 4) {
    return {
      tone: "bad",
      headline: `${sessions14} session${sessions14 === 1 ? "" : "s"} in 14 days isn't enough.`,
      body:
        "You need to be training at least every 2-3 days, no exceptions, or the fitness you're chasing never compounds. Pick a day right now and commit to it.",
    };
  }
  if (axesBehind >= 4) {
    return {
      tone: "warning",
      headline: `Showing up, but ${axesBehind} of ${totalAxes} axes are behind pace.`,
      body:
        "Consistency alone isn't the whole job — you're training, but not hitting the areas that need it most. Check your weakest axes below and steer your next few sessions there.",
    };
  }
  if (axesBehind >= 1) {
    return {
      tone: "warning",
      headline: `Solid effort — ${sessions14} sessions in the last 14 days.`,
      body: `${axesBehind} axis${axesBehind === 1 ? " is" : "es are"} still trailing pace, but you're close. Keep pushing there and you'll be back on track.`,
    };
  }
  return {
    tone: "good",
    headline: "You're exactly where you need to be.",
    body: `${sessions14} sessions in the last 14 days and every axis is on or ahead of pace. Keep this rhythm and Spartan Super is yours.`,
  };
}
