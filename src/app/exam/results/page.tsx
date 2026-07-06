"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/Toast";
import { EXAM_TESTS } from "@/data/examConfig";
import { LEVELS } from "@/data/levels";
import { placeFromResults } from "@/lib/placement";
import { strengthMapFromExam } from "@/lib/scoring";
import { clearExamSession, loadExamSession, type ExamSession } from "@/lib/examSession";
import { finalizeOnboardingFromExam } from "@/lib/finalizeOnboardingClient";
import { createClient } from "@/lib/supabase/client";

function ResultsContent() {
  const router = useRouter();
  const { notify } = useToast();
  const [session, setSession] = useState<ExamSession | null | undefined>(undefined);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setSession(loadExamSession());
  }, []);

  const placement = useMemo(() => (session ? placeFromResults(session.results) : null), [session]);
  const seed = useMemo(() => (session ? strengthMapFromExam(session.results) : null), [session]);

  useEffect(() => {
    if (session === null) router.replace("/onboarding/level");
  }, [session, router]);

  if (session === undefined || !session || !placement || !seed) return null;

  const level = LEVELS[placement.level - 1];

  async function handleContinue() {
    setSubmitting(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not signed in.");

      const { error: examError } = await supabase.from("exam_results").insert({
        user_id: user.id,
        results: session!.results,
        placed_level: placement!.level,
      });
      if (examError) throw examError;

      if (session!.mode === "onboarding") {
        await finalizeOnboardingFromExam(placement!.level, seed!);
        clearExamSession();
        router.push("/home");
      } else {
        const { error: profileError } = await supabase
          .from("profiles")
          .update({ level: placement!.level, exam_done: true })
          .eq("id", user.id);
        if (profileError) throw profileError;

        const { error: mapError } = await supabase
          .from("strength_map")
          .update({ ...seed })
          .eq("user_id", user.id);
        if (mapError) throw mapError;

        clearExamSession();
        notify("Placement updated.", "success");
        router.push("/progress");
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't save your results.", "error");
      setSubmitting(false);
    }
  }

  return (
    <OnboardingShell step={7} totalSteps={7} title="Your Placement">
      <Card className="text-center">
        <div className="text-xs uppercase tracking-wide text-ink-dim">You placed into</div>
        <div className="mt-1 font-display text-3xl font-bold text-accent">
          Level {level.level} · {level.name}
        </div>
        <div className="mt-1 text-sm text-ink-dim">{level.blurb}</div>
        {placement.cappedAtLevel3 ? (
          <div className="mt-3 rounded-lg bg-warning/10 px-3 py-2 text-sm text-warning">
            3 or more tests marked N/A, so placement was capped at Level 3.
          </div>
        ) : null}
      </Card>

      <div className="mt-4 space-y-2">
        {session.results.map((r) => {
          const def = EXAM_TESTS.find((t) => t.id === r.testId)!;
          return (
            <Card key={r.testId} className="flex items-center justify-between">
              <span className="text-ink">{def.title}</span>
              <span className="text-ink-dim">
                {r.na ? "N/A" : def.brackets[r.bracketIndex ?? 0]?.label ?? "—"}
              </span>
            </Card>
          );
        })}
      </div>

      <Button className="mt-8 w-full" onClick={handleContinue} disabled={submitting}>
        {submitting ? "Saving..." : "Continue"}
      </Button>
    </OnboardingShell>
  );
}

export default function ExamResultsPage() {
  return (
    <Suspense fallback={null}>
      <ResultsContent />
    </Suspense>
  );
}
