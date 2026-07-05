export const METERS_PER_MILE = 1609.344;
export const KG_PER_LB = 0.45359237;

export const milesToMeters = (mi: number) => mi * METERS_PER_MILE;
export const metersToMiles = (m: number) => m / METERS_PER_MILE;
export const lbsToKg = (lb: number) => lb * KG_PER_LB;
export const kgToLbs = (kg: number) => kg / KG_PER_LB;
export const cmToFeetInches = (cm: number) => {
  const totalInches = cm / 2.54;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return { feet, inches };
};
export const feetInchesToCm = (feet: number, inches: number) =>
  (feet * 12 + inches) * 2.54;

export function formatMiles(meters: number, digits = 2): string {
  return `${metersToMiles(meters).toFixed(digits)} mi`;
}

export function paceSecPerMile(distanceM: number, durationSec: number): number {
  const miles = metersToMiles(distanceM);
  if (miles <= 0) return Infinity;
  return durationSec / miles;
}
