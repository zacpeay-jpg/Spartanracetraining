import type { RunLog } from "@/types";
import { metersToMiles } from "@/lib/units";

export interface PersonalRecord {
  seconds: number;
  runId: string;
  dateISO: string;
}

export interface PersonalRecords {
  fastestMile: PersonalRecord | null;
  fastest5k: PersonalRecord | null;
  fastest10k: PersonalRecord | null;
  longestRun: { meters: number; runId: string; dateISO: string } | null;
}

const FIVE_K_MI = 3.10686;
const TEN_K_MI = 6.21371;

function bestEquivalent(runs: RunLog[], thresholdMi: number, targetMi: number): PersonalRecord | null {
  let best: PersonalRecord | null = null;
  for (const run of runs) {
    const mi = metersToMiles(run.distanceM);
    if (mi < thresholdMi || run.durationSec <= 0) continue;
    const paceSecPerMi = run.durationSec / mi;
    const equivSec = paceSecPerMi * targetMi;
    if (!best || equivSec < best.seconds) {
      best = { seconds: equivSec, runId: run.id, dateISO: run.dateISO };
    }
  }
  return best;
}

export function computePersonalRecords(runs: RunLog[]): PersonalRecords {
  const fastestMile = bestEquivalent(runs, 0.95, 1);
  const fastest5k = bestEquivalent(runs, 3.0, FIVE_K_MI);
  const fastest10k = bestEquivalent(runs, 6.0, TEN_K_MI);

  let longestRun: PersonalRecords["longestRun"] = null;
  for (const run of runs) {
    if (!longestRun || run.distanceM > longestRun.meters) {
      longestRun = { meters: run.distanceM, runId: run.id, dateISO: run.dateISO };
    }
  }

  return { fastestMile, fastest5k, fastest10k, longestRun };
}

export function isNewPR(runs: RunLog[], candidate: RunLog): string[] {
  const before = computePersonalRecords(runs.filter((r) => r.id !== candidate.id));
  const after = computePersonalRecords([...runs.filter((r) => r.id !== candidate.id), candidate]);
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
  if (after.longestRun?.runId === candidate.id && after.longestRun.meters !== before.longestRun?.meters) {
    badges.push("Longest Run");
  }
  return badges;
}
