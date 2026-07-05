import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage, STORAGE_KEYS } from "@/lib/storage";
import type { AppSettings } from "@/types";

interface SettingsState {
  settings: AppSettings;
  setHapticsEnabled: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      settings: { hapticsEnabled: true, reducedMotion: false },
      setHapticsEnabled: (v) => set({ settings: { ...get().settings, hapticsEnabled: v } }),
      setReducedMotion: (v) => set({ settings: { ...get().settings, reducedMotion: v } }),
    }),
    {
      name: STORAGE_KEYS.settings,
      storage: createJSONStorage(() => zustandAsyncStorage),
    }
  )
);
