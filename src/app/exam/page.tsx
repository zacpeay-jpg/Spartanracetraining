"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { OnboardingShell } from "@/components/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { Stopwatch } from "@/components/Stopwatch";
import { EXAM_TESTS } from "@/data/examConfig";
import { buildResult } from "@/lib/placement";
import { saveExamSession } from "@/lib/examSession";
import type { ExamTestResult } from "@/types";

function ExamContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") === "retake" ? "retake" : "onboarding";

  const [step, setStep] = useState(0);
  const [results, setResults] = useState<ExamTestResult[]>([]);
  const [rawValue, setRawValue] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");

  const test = EXAM_TESTS[step];
  const isLast = step === EXAM_TESTS.length - 1;

  function resetInputs() {
    setRawValue("");
    setMinutes("");
    setSeconds("");
  }

  function commitAndAdvance(value: number | null, na: boolean) {
    const result = buildResult(test.id, na, value);
    const next = [...results, result];
    setResults(next);
    resetInputs();
    if (isLast) {
      saveExamSession({ mode, results: next });
      router.push(`/exam/results?mode=${mode}`);
    } else {
      setStep((s) => s + 1);
    }
  }

  function submitValue() {
    if (test.inputType === "stopwatch_down") {
      const m = Number(minutes) || 0;
      const s = Number(seconds) || 0;
      commitAndAdvance(m * 60 + s, false);
    } else {
      const v = Number(rawValue);
      if (Number.isNaN(v)) return;
      commitAndAdvance(v, false);
    }
  }

  return (
    <OnboardingShell
      step={step + 1}
      totalSteps={EXAM_TESTS.length}
      title={`Test ${step + 1} of ${EXAM_TESTS.length}`}
      subtitle={test.title}
    >
      <p className="text-ink-dim">{test.instructions}</p>

      {test.equipmentRequired ? (
        <p className="mt-2 text-xs uppercase tracking-wide text-ink-faint">Requires: {test.equipmentRequired}</p>
      ) : null}

      <div className="mt-6 space-y-4">
        {test.inputType === "stopwatch_down" ? (
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              inputMode="numeric"
              placeholder="min"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="min-h-[44px] rounded-lg border border-border bg-bg-card-alt px-3 py-2 text-center text-lg text-ink focus:border-accent focus:outline-none"
            />
            <input
              type="number"
              inputMode="numeric"
              placeholder="sec"
              value={seconds}
              onChange={(e) => setSeconds(e.target.value)}
              className="min-h-[44px] rounded-lg border border-border bg-bg-card-alt px-3 py-2 text-center text-lg text-ink focus:border-accent focus:outline-none"
            />
          </div>
        ) : (
          <>
            <Stopwatch onCommit={(sec) => setRawValue(String(sec))} />
            <input
              type="number"
              inputMode="numeric"
              placeholder={test.unit === "reps" ? "reps" : "seconds"}
              value={rawValue}
              onChange={(e) => setRawValue(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-border bg-bg-card-alt px-3 py-2 text-center text-lg text-ink focus:border-accent focus:outline-none"
            />
          </>
        )}

        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => commitAndAdvance(null, true)}>
            N/A
          </Button>
          <Button className="flex-1" onClick={submitValue}>
            {isLast ? "Finish Exam" : "Next"}
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
}

export default function ExamPage() {
  return (
    <Suspense fallback={null}>
      <ExamContent />
    </Suspense>
  );
}
