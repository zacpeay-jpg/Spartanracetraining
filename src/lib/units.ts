export const METERS_PER_MILE = 1609.344;
export const KG_PER_LB = 0.45359237;
export const CM_PER_IN = 2.54;

export const lbsToKg = (lb: number) => lb * KG_PER_LB;
export const inToCm = (inches: number) => inches * CM_PER_IN;

export function formatMiles(miles: number, digits = 2): string {
  return `${miles.toFixed(digits)} mi`;
}

export function paceSecPerMile(miles: number, durationSec: number): number {
  if (miles <= 0) return Infinity;
  return durationSec / miles;
}

export function formatDuration(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = Math.floor(totalSec % 60);
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatPace(secPerMile: number): string {
  if (!isFinite(secPerMile) || secPerMile <= 0) return "--:--";
  const m = Math.floor(secPerMile / 60);
  const s = Math.round(secPerMile % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
