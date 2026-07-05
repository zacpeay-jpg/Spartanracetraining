import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage, STORAGE_KEYS } from "@/lib/storage";
import type { RunLog } from "@/types";
import { generateId } from "@/lib/id";

interface RunLogState {
  runs: RunLog[];
  addRun: (run: Omit<RunLog, "id" | "dateISO">) => RunLog;
  deleteRun: (id: string) => void;
}

export const useRunLogStore = create<RunLogState>()(
  persist(
    (set, get) => ({
      runs: [],
      addRun: (run) => {
        const full: RunLog = {
          ...run,
          id: generateId(),
          dateISO: new Date().toISOString(),
        };
        set({ runs: [...get().runs, full] });
        return full;
      },
      deleteRun: (id) => set({ runs: get().runs.filter((r) => r.id !== id) }),
    }),
    {
      name: STORAGE_KEYS.runLogs,
      storage: createJSONStorage(() => zustandAsyncStorage),
    }
  )
);
