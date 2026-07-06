import type { ExamTestResult } from "@/types";

const KEY = "spartan-exam-session";

export interface ExamSession {
  mode: "onboarding" | "retake";
  results: ExamTestResult[];
}

export function saveExamSession(session: ExamSession) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(KEY, JSON.stringify(session));
}

export function loadExamSession(): ExamSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ExamSession;
  } catch {
    return null;
  }
}

export function clearExamSession() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(KEY);
}
