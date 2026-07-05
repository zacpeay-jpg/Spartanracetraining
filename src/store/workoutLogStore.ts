import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage, STORAGE_KEYS } from "@/lib/storage";
import type { WorkoutLog } from "@/types";
import { generateId } from "@/lib/id";

interface WorkoutLogState {
  logs: WorkoutLog[];
  addLog: (log: Omit<WorkoutLog, "id" | "dateISO">) => WorkoutLog;
  logsForTemplate: (templateId: string) => WorkoutLog[];
}

export const useWorkoutLogStore = create<WorkoutLogState>()(
  persist(
    (set, get) => ({
      logs: [],
      addLog: (log) => {
        const full: WorkoutLog = {
          ...log,
          id: generateId(),
          dateISO: new Date().toISOString(),
        };
        set({ logs: [...get().logs, full] });
        return full;
      },
      logsForTemplate: (templateId) => get().logs.filter((l) => l.templateId === templateId),
    }),
    {
      name: STORAGE_KEYS.workoutLogs,
      storage: createJSONStorage(() => zustandAsyncStorage),
    }
  )
);
