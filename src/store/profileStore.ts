import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage, STORAGE_KEYS } from "@/lib/storage";
import type { Equipment, FitnessLevel, Goal, Profile, Sex } from "@/types";
import { defaultGoalForLevel } from "@/lib/calorie";

export const DEFAULT_EQUIPMENT: Equipment = {
  pullUpBar: "na",
  dumbbells: "na",
  sandbag: "na",
  bucket: "na",
  treadmill: "na",
  outdoorAccess: "have",
};

const DEFAULT_RACE_DATE = "2028-03-15";

export const DEFAULT_PROFILE: Profile = {
  name: "",
  age: 30,
  heightCm: 175,
  weightKg: 75,
  sex: "male",
  goal: "maintain",
  equipment: DEFAULT_EQUIPMENT,
  level: 1,
  raceDateISO: DEFAULT_RACE_DATE,
  onboardingComplete: false,
  createdAtISO: new Date().toISOString(),
};

interface ProfileState {
  profile: Profile;
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  setEquipment: (equipment: Equipment) => void;
  setLevel: (level: FitnessLevel) => void;
  setGoalForLevel: (level: FitnessLevel) => void;
  completeOnboarding: () => void;
  resetProfile: () => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      profile: DEFAULT_PROFILE,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      updateProfile: (patch) => set({ profile: { ...get().profile, ...patch } }),
      setEquipment: (equipment) => set({ profile: { ...get().profile, equipment } }),
      setLevel: (level) => set({ profile: { ...get().profile, level } }),
      setGoalForLevel: (level) =>
        set({ profile: { ...get().profile, goal: defaultGoalForLevel(level) as Goal } }),
      completeOnboarding: () =>
        set({ profile: { ...get().profile, onboardingComplete: true } }),
      resetProfile: () => set({ profile: DEFAULT_PROFILE }),
    }),
    {
      name: STORAGE_KEYS.profile,
      storage: createJSONStorage(() => zustandAsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export type { Sex };
