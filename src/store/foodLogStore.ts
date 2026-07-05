import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage, STORAGE_KEYS } from "@/lib/storage";
import type { FoodItem, FoodLogEntry, MealSection } from "@/types";
import { generateId } from "@/lib/id";
import { todayISODate } from "@/lib/date";

interface FoodLogState {
  entries: FoodLogEntry[];
  recentFoods: FoodItem[];
  addEntry: (dateISO: string, section: MealSection, food: FoodItem) => void;
  removeEntry: (id: string) => void;
  entriesForDate: (dateISO: string) => FoodLogEntry[];
}

export const useFoodLogStore = create<FoodLogState>()(
  persist(
    (set, get) => ({
      entries: [],
      recentFoods: [],
      addEntry: (dateISO, section, food) => {
        const entry: FoodLogEntry = {
          id: generateId(),
          dateISO,
          section,
          food,
          loggedAtISO: new Date().toISOString(),
        };
        const recentFoods = [food, ...get().recentFoods.filter((f) => f.name !== food.name)].slice(
          0,
          12
        );
        set({ entries: [...get().entries, entry], recentFoods });
      },
      removeEntry: (id) => set({ entries: get().entries.filter((e) => e.id !== id) }),
      entriesForDate: (dateISO) => get().entries.filter((e) => e.dateISO === dateISO),
    }),
    {
      name: STORAGE_KEYS.foodLogs,
      storage: createJSONStorage(() => zustandAsyncStorage),
    }
  )
);

export function todayKey() {
  return todayISODate();
}
