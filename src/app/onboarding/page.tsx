"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/OnboardingShell";
import { TextField } from "@/components/ui/TextField";
import { ChoicePills } from "@/components/ui/ChoicePills";
import { Button } from "@/components/ui/Button";
import { loadDraft, saveDraft, type OnboardingDraft } from "@/lib/onboardingDraft";
import type { Goal, Sex } from "@/lib/supabase/database.types";

export default function OnboardingProfilePage() {
  const router = useRouter();
  const [draft, setDraft] = useState<OnboardingDraft | null>(null);

  useEffect(() => {
    setDraft(loadDraft());
  }, []);

  if (!draft) return null;

  function update<K extends keyof OnboardingDraft>(key: K, value: OnboardingDraft[K]) {
    setDraft((d) => (d ? { ...d, [key]: value } : d));
  }

  function next() {
    saveDraft(draft!);
    router.push("/onboarding/equipment");
  }

  const canContinue = draft.name.trim().length > 0 && draft.age > 0 && draft.heightIn > 0 && draft.weightLb > 0;

  return (
    <OnboardingShell step={1} totalSteps={4} title="Tell us about you" subtitle="This sets your baseline for training and nutrition targets.">
      <div className="space-y-4">
        <TextField label="Name" value={draft.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" />
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Age"
            type="number"
            inputMode="numeric"
            value={draft.age}
            onChange={(e) => update("age", Number(e.target.value))}
          />
          <div>
            <span className="mb-1 block text-xs uppercase tracking-wide text-ink-dim">Sex</span>
            <ChoicePills<Sex>
              value={draft.sex}
              onChange={(v) => update("sex", v)}
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
              ]}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Height (in)"
            type="number"
            inputMode="numeric"
            value={draft.heightIn}
            onChange={(e) => update("heightIn", Number(e.target.value))}
          />
          <TextField
            label="Weight (lb)"
            type="number"
            inputMode="numeric"
            value={draft.weightLb}
            onChange={(e) => update("weightLb", Number(e.target.value))}
          />
        </div>
        <div>
          <span className="mb-1 block text-xs uppercase tracking-wide text-ink-dim">Goal</span>
          <ChoicePills<Goal>
            value={draft.goal}
            onChange={(v) => update("goal", v)}
            options={[
              { value: "lose", label: "Lose Weight" },
              { value: "maintain", label: "Maintain" },
              { value: "gain", label: "Gain Muscle" },
            ]}
          />
        </div>
        <TextField
          label="Race Date"
          type="date"
          value={draft.raceDate}
          onChange={(e) => update("raceDate", e.target.value)}
        />
      </div>

      <Button className="mt-8 w-full" disabled={!canContinue} onClick={next}>
        Continue
      </Button>
    </OnboardingShell>
  );
}
