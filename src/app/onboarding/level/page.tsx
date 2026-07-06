"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LEVELS } from "@/data/levels";
import { loadDraft, saveDraft } from "@/lib/onboardingDraft";
import { finalizeOnboardingManual } from "@/lib/finalizeOnboardingClient";
import { useToast } from "@/components/Toast";
import type { FitnessLevel } from "@/lib/supabase/database.types";

export default function OnboardingLevelPage() {
  const router = useRouter();
  const { notify } = useToast();
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<FitnessLevel | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Make sure the draft (profile + equipment) is complete before this step is usable.
    loadDraft();
    setReady(true);
  }, []);

  if (!ready) return null;

  function takeExam() {
    saveDraft({});
    router.push("/exam?mode=onboarding");
  }

  async function pickManually() {
    if (!selected) return;
    setSubmitting(true);
    try {
      await finalizeOnboardingManual(selected);
      router.push("/home");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't save your profile.", "error");
      setSubmitting(false);
    }
  }

  return (
    <OnboardingShell
      step={3}
      totalSteps={4}
      title="How fit are you today?"
      subtitle="Take the 7-test entrance exam for the most accurate placement, or pick your level yourself."
    >
      <Button variant="primary" className="w-full" onClick={takeExam}>
        Take the Entrance Exam
      </Button>

      <div className="my-6 flex items-center gap-3 text-ink-faint">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs uppercase tracking-wide">or pick manually</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="space-y-2">
        {LEVELS.map((lvl) => (
          <Card
            key={lvl.level}
            onClick={() => setSelected(lvl.level)}
            className="flex cursor-pointer items-center justify-between"
            style={selected === lvl.level ? { borderColor: "#D65420" } : undefined}
          >
            <div>
              <div className="font-medium text-ink">
                Level {lvl.level} · {lvl.name}
              </div>
              <div className="text-sm text-ink-dim">{lvl.blurb}</div>
            </div>
            <div
              className={`h-5 w-5 rounded-full border-2 ${
                selected === lvl.level ? "border-accent bg-accent" : "border-border"
              }`}
            />
          </Card>
        ))}
      </div>

      <Button className="mt-6 w-full" variant="secondary" disabled={!selected || submitting} onClick={pickManually}>
        {submitting ? "Saving..." : "Continue with this level"}
      </Button>
    </OnboardingShell>
  );
}
