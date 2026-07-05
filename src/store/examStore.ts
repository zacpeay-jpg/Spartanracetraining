import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage, STORAGE_KEYS } from "@/lib/storage";
import type { ExamResult } from "@/types";
import { generateId } from "@/lib/id";

interface ExamState {
  exams: ExamResult[];
  addExam: (exam: Omit<ExamResult, "id" | "dateISO">) => ExamResult;
  latestExam: () => ExamResult | null;
}

export const useExamStore = create<ExamState>()(
  persist(
    (set, get) => ({
      exams: [],
      addExam: (exam) => {
        const full: ExamResult = {
          ...exam,
          id: generateId(),
          dateISO: new Date().toISOString(),
        };
        set({ exams: [...get().exams, full] });
        return full;
      },
      latestExam: () => {
        const { exams } = get();
        if (exams.length === 0) return null;
        return exams[exams.length - 1];
      },
    }),
    {
      name: STORAGE_KEYS.exams,
      storage: createJSONStorage(() => zustandAsyncStorage),
    }
  )
);
