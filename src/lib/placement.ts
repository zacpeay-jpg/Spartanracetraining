import { EXAM_TESTS, getExamTest } from "@/data/examConfig";
import type { ExamTestResult } from "@/types";
import type { FitnessLevel } from "@/lib/supabase/database.types";

export function bracketIndexForValue(testId: ExamTestResult["testId"], value: number): number {
  const def = getExamTest(testId);
  if (def.lowerIsBetter) {
    for (let i = 0; i < def.brackets.length; i++) {
      const b = def.brackets[i];
      if (value < (b.max ?? Infinity)) return i;
    }
    return 0;
  }
  let best = 0;
  for (let i = 0; i < def.brackets.length; i++) {
    const b = def.brackets[i];
    if (value >= (b.min ?? 0)) best = i;
  }
  return best;
}

export interface PlacementResult {
  level: FitnessLevel;
  averageScore: number; // 0-4
  naCount: number;
  cappedAtLevel3: boolean;
}

/** 3+ N/A tests caps placement at Level 3 (equipment gaps shouldn't inflate your placement). */
export function placeFromResults(results: ExamTestResult[]): PlacementResult {
  const naCount = results.filter((r) => r.na).length;
  const scored = results.filter((r) => !r.na && r.bracketIndex !== null);

  const averageScore =
    scored.length > 0 ? scored.reduce((sum, r) => sum + (r.bracketIndex ?? 0), 0) / scored.length : 0;

  let level = Math.min(5, Math.max(1, Math.round(averageScore) + 1)) as FitnessLevel;

  const cappedAtLevel3 = naCount >= 3;
  if (cappedAtLevel3 && level > 3) {
    level = 3;
  }

  return { level, averageScore, naCount, cappedAtLevel3 };
}

export function buildResult(
  testId: ExamTestResult["testId"],
  na: boolean,
  rawValue: number | null
): ExamTestResult {
  if (na || rawValue === null) {
    return { testId, na: true, rawValue: null, bracketIndex: null };
  }
  return { testId, na: false, rawValue, bracketIndex: bracketIndexForValue(testId, rawValue) };
}

export const EXAM_TEST_ORDER = EXAM_TESTS.map((t) => t.id);
