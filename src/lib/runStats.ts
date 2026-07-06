import type { RunRow } from "@/lib/supabase/database.types";

export interface PersonalRecord {
  seconds: number;
  runId: string;
  date: string;
}

export interface PersonalRecords {
  fastestMile: PersonalRecord | null;
  fastest5k: PersonalRecord | null;
  fastest10k: PersonalRecord | null;
  longestRun: { miles: number; runId: string; date: string } | null;
}

const FIVE_K_MI = 3.10686;
const TEN_K_MI = 6.21371;

function bestEquivalent(runs: RunRow[], thresholdMi: number, targetMi: number): PersonalRecord | null {
  let best: PersonalRecord | null = null;
  for (const run of runs) {
    if (run.miles < thresholdMi || run.seconds <= 0) continue;
    const paceSecPerMi = run.seconds / run.miles;
    const equivSec = paceSecPerMi * targetMi;
    if (!best || equivSec < best.seconds) {
      best = { seconds: equivSec, runId: run.id, date: run.date };
    }
  }
  return best;
}

export function computePersonalRecords(runs: RunRow[]): PersonalRecords {
  const fastestMile = bestEquivalent(runs, 0.95, 1);
  const fastest5k = bestEquivalent(runs, 3.0, FIVE_K_MI);
  const fastest10k = bestEquivalent(runs, 6.0, TEN_K_MI);

  let longestRun: PersonalRecords["longestRun"] = null;
  for (const run of runs) {
    if (!longestRun || run.miles > longestRun.miles) {
      longestRun = { miles: run.miles, runId: run.id, date: run.date };
    }
  }

  return { fastestMile, fastest5k, fastest10k, longestRun };
}

export function newPRBadges(runs: RunRow[], candidate: RunRow): string[] {
  const others = runs.filter((r) => r.id !== candidate.id);
  const before = computePersonalRecords(others);
  const after = computePersonalRecords([...others, candidate]);
  const badges: string[] = [];
  if (after.fastestMile?.runId === candidate.id && after.fastestMile.seconds !== before.fastestMile?.seconds) {
    badges.push("Fastest Mile");
  }
  if (after.fastest5k?.runId === candidate.id && after.fastest5k.seconds !== before.fastest5k?.seconds) {
    badges.push("Fastest 5K");
  }
  if (after.fastest10k?.runId === candidate.id && after.fastest10k.seconds !== before.fastest10k?.seconds) {
    badges.push("Fastest 10K");
  }
  if (after.longestRun?.runId === candidate.id && after.longestRun.miles !== before.longestRun?.miles) {
    badges.push("Longest Run");
  }
  return badges;
}
