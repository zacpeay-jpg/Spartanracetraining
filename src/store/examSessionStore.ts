import { create } from "zustand";
import type { ExamTestResult } from "@/types";
import type { PlacementResult } from "@/lib/placement";

interface ExamSessionState {
  context: "onboarding" | "retest";
  results: ExamTestResult[];
  placement: PlacementResult | null;
  startSession: (context: "onboarding" | "retest") => void;
  recordResult: (result: ExamTestResult) => void;
  setPlacement: (placement: PlacementResult) => void;
  reset: () => void;
}

export const useExamSessionStore = create<ExamSessionState>((set, get) => ({
  context: "onboarding",
  results: [],
  placement: null,
  startSession: (context) => set({ context, results: [], placement: null }),
  recordResult: (result) => {
    const existing = get().results.filter((r) => r.testId !== result.testId);
    set({ results: [...existing, result] });
  },
  setPlacement: (placement) => set({ placement }),
  reset: () => set({ results: [], placement: null }),
}));
