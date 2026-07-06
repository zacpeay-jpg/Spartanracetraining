import type { Equipment, Goal, Sex } from "@/lib/supabase/database.types";

export interface OnboardingDraft {
  name: string;
  age: number;
  sex: Sex;
  heightIn: number;
  weightLb: number;
  goal: Goal;
  raceDate: string;
  equipment: Equipment;
}

const KEY = "spartan-onboarding-draft";

export const DEFAULT_EQUIPMENT: Equipment = {
  pullUpBar: "na",
  dumbbells: "na",
  sandbag: "na",
  bucket: "na",
  treadmill: "na",
  outdoorAccess: "have",
};

export const DEFAULT_DRAFT: OnboardingDraft = {
  name: "",
  age: 30,
  sex: "male",
  heightIn: 68,
  weightLb: 180,
  goal: "maintain",
  raceDate: "2028-03-15",
  equipment: DEFAULT_EQUIPMENT,
};

export function loadDraft(): OnboardingDraft {
  if (typeof window === "undefined") return DEFAULT_DRAFT;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return DEFAULT_DRAFT;
    return { ...DEFAULT_DRAFT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_DRAFT;
  }
}

export function saveDraft(partial: Partial<OnboardingDraft>) {
  if (typeof window === "undefined") return;
  const current = loadDraft();
  window.sessionStorage.setItem(KEY, JSON.stringify({ ...current, ...partial }));
}

export function clearDraft() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(KEY);
}
